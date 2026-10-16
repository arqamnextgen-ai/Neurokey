"""
NeuroKey High-Throughput FastAPI Server
Gateway for EEG acquisition, real-time signal processing, ML inference with abstention,
consent management, and safety-gated intent action dispatching.
"""
import os
import json
import pickle
import time
import asyncio
from typing import Dict, List, Optional
import numpy as np
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from services.signal.adapter import BaseEEGAdapter, DeviceMetadata, SignalChunk, HealthStatus
from services.signal.generator import MockSignalAdapter
from services.inference.preprocessor import EEGPreprocessor
from services.api.consent import ConsentManager, ConsentRecord, AuditEntry
from services.api.actions import SafeActionEngine, ALLOWLISTED_ACTIONS, ActionRequest
from services.api.calibration import CalibrationManager, CalibrationSession
from services.api.assistant import ScopedAssistantBridge, AgentWorkflowPlan


app = FastAPI(
    title="NeuroKey BCI Research & Interaction API",
    version="1.0.0-rc1",
    description="Enterprise-grade BCI platform API enforcing scientific boundaries, explicit consent, and safe intent execution."
)

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Core Service Singletons
adapter = MockSignalAdapter(seed=42)
adapter.connect()
preprocessor = EEGPreprocessor()
consent_mgr = ConsentManager()
action_engine = SafeActionEngine()
calibration_mgr = CalibrationManager()
assistant_bridge = ScopedAssistantBridge(is_enabled=False)

# Load Trained Model Artifact
MODEL_PATH = "services/inference/model_artifacts/model.pkl"
METADATA_PATH = "services/inference/model_artifacts/metadata.json"
model_artifact = None
model_meta = {}

if os.path.exists(MODEL_PATH) and os.path.exists(METADATA_PATH):
    with open(MODEL_PATH, "rb") as f:
        model_artifact = pickle.load(f)
    with open(METADATA_PATH, "r") as f:
        model_meta = json.load(f)

# Global Session State
active_session_state = {
    "session_id": "ses-live-001",
    "status": "RUNNING",  # "RUNNING", "PAUSED", "STOPPED"
    "participant_id": "participant_default",
    "start_time": time.time(),
    "abstention_threshold": 0.65,
    "last_prediction": None
}


class PredictionResult(BaseModel):
    predicted_label: str
    confidence: float
    probabilities: Dict[str, float]
    entropy: float
    abstain: bool
    model_version: str
    preprocessor_version: str
    signal_quality_ok: bool
    requires_confirmation: bool


@app.get("/api/health")
def get_health():
    health = adapter.get_health_status()
    return {
        "status": "ONLINE",
        "service": "NeuroKey Core Gateway",
        "health": health.dict(),
        "model_loaded": model_artifact is not None,
        "model_version": model_meta.get("model_version", "v1.0.0-rf-baseline"),
        "session_state": active_session_state
    }


@app.get("/api/metadata")
def get_metadata():
    return {
        "device": adapter.get_metadata().dict(),
        "model_metadata": model_meta,
        "preprocessor": {
            "version": preprocessor.version,
            "bands": ["Delta (0.5-4Hz)", "Theta (4-8Hz)", "Alpha/Mu (8-13Hz)", "Beta (13-30Hz)"],
            "sampling_rate": preprocessor.sampling_rate
        },
        "scientific_disclaimer": "NeuroKey provides deterministic BCI simulation and task-bounded decoding. It does NOT decode unrestricted thoughts."
    }


# --- Session Lifecycle ---
@app.post("/api/session/start")
def start_session():
    active_session_state["status"] = "RUNNING"
    active_session_state["start_time"] = time.time()
    consent_mgr.audit_log.append(AuditEntry(
        event_type="SESSION_STARTED",
        actor_id=active_session_state["participant_id"],
        details={"session_id": active_session_state["session_id"]}
    ))
    return {"status": "SUCCESS", "session_state": active_session_state}


@app.post("/api/session/pause")
def pause_session():
    active_session_state["status"] = "PAUSED"
    consent_mgr.audit_log.append(AuditEntry(
        event_type="SESSION_PAUSED",
        actor_id=active_session_state["participant_id"],
        details={"session_id": active_session_state["session_id"]}
    ))
    return {"status": "SUCCESS", "session_state": active_session_state}


@app.post("/api/session/stop")
def stop_session():
    active_session_state["status"] = "STOPPED"
    consent_mgr.audit_log.append(AuditEntry(
        event_type="SESSION_STOPPED",
        actor_id=active_session_state["participant_id"],
        details={"session_id": active_session_state["session_id"]}
    ))
    return {"status": "SUCCESS", "session_state": active_session_state}


@app.get("/api/session/status")
def get_session_status():
    return active_session_state


# --- Signal Simulation Controls ---
@app.post("/api/signal/intent-override")
def override_intent(intent: str = Query(..., description="Simulated task: REST, LEFT_HAND, RIGHT_HAND, FEET")):
    adapter.set_intent(intent)
    return {"status": "SUCCESS", "current_intent": intent}


@app.post("/api/signal/fault-injection")
def inject_fault(dropouts: bool = False, artifacts: bool = True):
    adapter.set_dropout_simulation(dropouts)
    adapter.simulate_artifacts = artifacts
    return {
        "status": "SUCCESS",
        "simulate_dropouts": dropouts,
        "simulate_artifacts": artifacts
    }


# --- Inference Endpoint ---
def run_window_inference(raw_data: np.ndarray, quality_ok: bool) -> PredictionResult:
    if model_artifact is None:
        return PredictionResult(
            predicted_label="UNAVAILABLE",
            confidence=0.0,
            probabilities={},
            entropy=1.0,
            abstain=True,
            model_version="none",
            preprocessor_version=preprocessor.version,
            signal_quality_ok=quality_ok,
            requires_confirmation=False
        )

    # Preprocessing
    filtered = preprocessor.filter_signal(raw_data)
    features = preprocessor.extract_bandpowers(filtered).reshape(1, -1)

    probs = model_artifact.predict_proba(features)[0]
    classes = model_meta.get("classes", ["REST", "LEFT_HAND", "RIGHT_HAND", "FEET"])
    prob_dict = {classes[i]: round(float(probs[i]), 4) for i in range(len(classes))}

    # Entropy calculation: H = - sum(p * log2(p))
    entropy = float(-np.sum([p * np.log2(p + 1e-12) for p in probs]))
    max_idx = int(np.argmax(probs))
    confidence = float(probs[max_idx])
    label = classes[max_idx]

    # Abstention logic: If signal quality poor OR confidence below threshold
    threshold = active_session_state.get("abstention_threshold", 0.65)
    should_abstain = (confidence < threshold) or (not quality_ok)
    
    final_label = "ABSTAIN / UNCERTAIN" if should_abstain else label
    requires_conf = (final_label in ["FEET", "SEND_BROADCAST_ALERT"])

    res = PredictionResult(
        predicted_label=final_label,
        confidence=round(confidence, 4),
        probabilities=prob_dict,
        entropy=round(entropy, 4),
        abstain=should_abstain,
        model_version=model_meta.get("model_version", "v1.0.0-rf-baseline"),
        preprocessor_version=preprocessor.version,
        signal_quality_ok=quality_ok,
        requires_confirmation=requires_conf
    )
    active_session_state["last_prediction"] = res.dict()
    return res


@app.post("/api/inference/predict")
def predict_current_signal():
    chunk = adapter.stream_chunk(sample_count=250)
    data = np.array(chunk.data)
    # Check mean quality
    quality_ok = not any(q.status == "POOR" for q in chunk.quality_summary.values())
    return run_window_inference(data, quality_ok)


# --- Safe Intent Actions ---
@app.get("/api/actions/allowlist")
def get_allowlist():
    return ALLOWLISTED_ACTIONS


@app.get("/api/actions/pending")
def get_pending_actions():
    return list(action_engine.pending_requests.values())


@app.get("/api/actions/history")
def get_action_history():
    return action_engine.executed_history[-20:]


@app.post("/api/actions/dispatch")
def dispatch_action(intent: str, confidence: float = 0.85):
    # Enforce abstention: do not dispatch if uncertain
    if intent in ["ABSTAIN / UNCERTAIN", "REST"]:
        return {"status": "ABSTAINED", "message": "No action dispatched for uncertain or rest state."}
    req = action_engine.dispatch_intent(
        intent=intent,
        confidence=confidence,
        model_version=model_meta.get("model_version", "v1.0.0-rf-baseline")
    )
    return req


@app.post("/api/actions/approve/{request_id}")
def approve_action(request_id: str):
    res = action_engine.approve_action(request_id)
    if not res:
        raise HTTPException(status_code=404, detail="Action request not found or already processed.")
    return res


@app.post("/api/actions/cancel/{request_id}")
def cancel_action(request_id: str):
    res = action_engine.cancel_action(request_id)
    if not res:
        raise HTTPException(status_code=404, detail="Action request not found.")
    return res


# --- Calibration Lifecycle ---
@app.post("/api/calibration/start")
def start_calibration(participant_id: str = "participant_default"):
    return calibration_mgr.start_calibration(participant_id)


@app.post("/api/calibration/advance")
def advance_calibration_trial():
    session = calibration_mgr.advance_trial()
    if not session:
        raise HTTPException(status_code=400, detail="No active calibration session to advance.")
    return session


@app.post("/api/calibration/cancel")
def cancel_calibration():
    session = calibration_mgr.cancel_calibration()
    return session or {"status": "NO_ACTIVE_SESSION"}


@app.get("/api/calibration/status")
def get_calibration_status():
    return calibration_mgr.active_session or {"status": "IDLE"}


# --- Consent & Privacy Management ---
@app.get("/api/consent/status")
def get_consent_status(user_id: str = "participant_default"):
    rec = consent_mgr.records.get(user_id)
    return rec or {"is_active": False, "status": "NOT_FOUND"}


@app.post("/api/consent/grant")
def grant_user_consent(user_id: str = "participant_default", allow_raw: bool = False):
    return consent_mgr.grant_consent(user_id, allow_raw)


@app.post("/api/consent/revoke")
def revoke_user_consent(user_id: str = "participant_default"):
    return consent_mgr.revoke_consent(user_id)


@app.post("/api/consent/purge")
def purge_user_data(user_id: str = "participant_default"):
    return consent_mgr.purge_user_data(user_id)


@app.get("/api/consent/export")
def export_user_data(user_id: str = "participant_default"):
    return {
        "user_id": user_id,
        "consent": consent_mgr.records.get(user_id),
        "audit_trail": [a for a in consent_mgr.audit_log if a.actor_id == user_id],
        "exported_at": time.time(),
        "format": "JSON-GDPR-PORTABLE"
    }


# --- Scoped AI Bridge & AURIX Connector ---
@app.post("/api/assistant/toggle")
def toggle_assistant(enabled: bool):
    assistant_bridge.enable_service(enabled)
    return {"status": "SUCCESS", "is_enabled": assistant_bridge.is_enabled}


@app.post("/api/assistant/synthesize-plan")
def synthesize_plan(intent: str, phrase_context: str = ""):
    plan = assistant_bridge.synthesize_plan_from_intent(intent, phrase_context)
    if not plan:
        raise HTTPException(status_code=400, detail="Assistant is disabled or intent invalid.")
    return plan


@app.post("/api/assistant/approve-plan/{plan_id}")
def approve_agent_plan(plan_id: str):
    plan = assistant_bridge.approve_and_execute_plan(plan_id)
    if not plan:
        raise HTTPException(status_code=404, detail="Plan ID not found.")
    return plan


# --- Model Benchmarks & Audit Logs ---
@app.get("/api/models/benchmarks")
def get_model_benchmarks():
    report_path = "services/inference/model_artifacts/neural_benchmark_report.json"
    if os.path.exists(report_path):
        with open(report_path, "r") as f:
            return json.load(f)
    return {"status": "NO_BENCHMARKS_FOUND"}


@app.get("/api/audit/logs")
def get_audit_logs():
    return consent_mgr.audit_log[-50:]


# --- Real-Time WebSocket Telemetry ---
@app.websocket("/ws/telemetry")
async def websocket_telemetry(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            if active_session_state["status"] == "RUNNING":
                # Stream 50 samples (200ms at 250Hz)
                chunk = adapter.stream_chunk(sample_count=50)
                quality_ok = not any(q.status == "POOR" for q in chunk.quality_summary.values())
                
                # Run inference window every 200ms
                pred = run_window_inference(np.array(chunk.data), quality_ok)

                payload = {
                    "type": "TELEMETRY_FRAME",
                    "chunk": chunk.dict(),
                    "prediction": pred.dict(),
                    "health": adapter.get_health_status().dict(),
                    "session_id": active_session_state["session_id"]
                }
                await websocket.send_json(payload)
            else:
                # Send heartbeat when paused/stopped
                await websocket.send_json({
                    "type": "SESSION_PAUSED_HEARTBEAT",
                    "status": active_session_state["status"],
                    "session_id": active_session_state["session_id"]
                })

            await asyncio.sleep(0.2)  # 5 frames per second
    except WebSocketDisconnect:
        pass
    except Exception as e:
        print(f"WebSocket telemetry error: {e}")
