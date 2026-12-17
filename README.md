# NEUROKEY — Research-Grade Brain-Computer Interface Platform

> **Task-bounded EEG simulation, real-time spectral decoding, verifiable uncertainty abstention, and human-in-the-loop intent execution.**

NeuroKey is a full-stack Brain-Computer Interface (BCI) research and assistive interaction platform built with **FastAPI**, **scikit-learn / SciPy**, and **React + TypeScript + Tailwind CSS**. It implements an end-to-end 8-channel 10-20 EEG pipeline—from deterministic synthetic signal generation and digital filtering to supervised motor-imagery classification, Shannon-entropy abstention, revocable consent governance, and safety-gated action dispatch.

> **Scientific & Safety Disclaimer:** NeuroKey is an exploratory research and assistive-engineering platform. It is **not** a certified medical device, is validated on deterministic synthetic electrophysiological signals (`NK-SYNTH-MI-8CH`), and does **not** decode unrestricted thoughts.

---

## Table of Contents

- [Core Principles](#core-principles)
- [System Architecture](#system-architecture)
- [Repository Structure](#repository-structure)
- [Quick Start](#quick-start)
  - [Prerequisites](#prerequisites)
  - [Environment Configuration](#environment-configuration)
  - [Backend Setup (FastAPI)](#backend-setup-fastapi)
  - [Frontend Setup (React + Vite)](#frontend-setup-react--vite)
- [UI Modules](#ui-modules)
- [API & WebSocket Reference](#api--websocket-reference)
- [Signal Processing & ML Benchmarks](#signal-processing--ml-benchmarks)
- [Automated Test Suite](#automated-test-suite)
- [Docker Deployment](#docker-deployment)
- [Documentation Index](#documentation-index)
- [License & Disclaimer](#license--disclaimer)

---

## Core Principles

1. **Deterministic Bioelectric Simulation (`BaseEEGAdapter` / `MockSignalAdapter`)**  
   Simulates an 8-channel International 10-20 montage (`F3, F4, C3, C4, P3, P4, O1, O2`) at `250 Hz` with Alpha (`8–13 Hz`), Mu/Beta (`12–22 Hz`), Theta (`4–8 Hz`), Delta (`0.5–4 Hz`) rhythms, contralateral Event-Related Desynchronization (ERD) for motor imagery (`REST`, `LEFT_HAND`, `RIGHT_HAND`, `FEET`), ocular blink artifacts, EMG noise, and injectable packet dropouts.
2. **Abstention by Design**  
   Every inference frame computes class probabilities and Shannon entropy ($H = -\sum p_i \log_2 p_i$). Whenever maximum confidence falls below the configurable abstention threshold (default `0.65`) or any channel reports `POOR` signal quality, the decoder forces `ABSTAIN / UNCERTAIN` and suppresses automated action dispatch.
3. **Human-in-the-Loop Action Engine (`SafeActionEngine`)**  
   Separates low-risk UI navigation (`NAVIGATE_NEXT`, `NAVIGATE_PREV`, `SELECT_PHRASE`) from consequential actions (`SEND_BROADCAST_ALERT`, `PURGE_STORED_DATA`), which are permanently blocked from autonomous execution and require explicit human approval.
4. **Data Minimization & Revocable Consent (`ConsentManager`)**  
   Raw bioelectric potentials are processed locally in memory with zero egress to external LLMs. Participants can grant or revoke consent, export GDPR-portable JSON records, or trigger an irreversible data purge with full audit logging.

---

## System Architecture

```text
Physical / Mock EEG Source (8-Channel 10-20: F3, F4, C3, C4, P3, P4, O1, O2 @ 250 Hz)
        │
        ▼
BaseEEGAdapter Contract  ──► MockSignalAdapter (Seeded synthetic EEG + fault injection)
        │
        ▼
EEGPreprocessor (v1.2.0-butterworth-welch)
  ├─ 50 Hz IIR Notch Filter (Q = 30)
  ├─ 4th-Order Butterworth Bandpass (0.5 – 40.0 Hz)
  └─ Welch PSD Relative Bandpower (4 bands × 8 channels = 32 features)
        │
        ├───────────────────────────────────────┐
        ▼                                       ▼
ML Inference & Abstention               WebSocket Telemetry (/ws/telemetry)
  ├─ Random Forest / Linear SVM           └─ 5 Hz real-time frames (50 samples / 200 ms)
  └─ Confidence < 0.65 or POOR SNR ──► ABSTAIN / UNCERTAIN
        │
        ▼
SafeActionEngine (Allowlist + Human Approval Gate) & ScopedAssistantBridge
        │
        ▼
NeuroKey Web UI (apps/web — React 19, TypeScript, Vite, Tailwind CSS v4)
```

---

## Repository Structure

```text
NEUROKEY/
├── apps/
│   └── web/                          # React + TypeScript + Vite frontend (port 5175)
│       ├── src/
│       │   ├── App.tsx               # Root application & tab orchestration
│       │   └── components/           # 13 UI modules + kinetic motion canvas
│       ├── package.json
│       └── vite.config.ts
├── services/
│   ├── api/
│   │   ├── main.py                   # FastAPI gateway & WebSocket telemetry server
│   │   ├── actions.py                # Allowlisted SafeActionEngine & approval workflow
│   │   ├── assistant.py              # Scoped AI Assistant Bridge (disabled by default)
│   │   ├── calibration.py            # 12-trial guided motor imagery calibration state machine
│   │   └── consent.py                # Consent lifecycle, GDPR export, purge & audit ledger
│   ├── inference/
│   │   ├── preprocessor.py           # Butterworth bandpass, 50 Hz notch, Welch PSD features
│   │   ├── train_baselines.py        # GroupKFold baseline classifier training
│   │   ├── neural_benchmark.py       # Spectral baselines vs 1D-CNN/EEGNet benchmark
│   │   └── model_artifacts/          # Trained model.pkl, metadata.json & benchmark reports
│   └── signal/
│       ├── adapter.py                # BaseEEGAdapter interface & telemetry Pydantic models
│       └── generator.py              # Deterministic MockSignalAdapter EEG simulator
├── tests/
│   ├── safety/test_safety_actions.py # Safety gating, abstention & consent revocation tests
│   └── unit/
│       ├── test_preprocessing.py     # Notch attenuation & bandpower normalization tests
│       └── test_signal.py            # Deterministic seed, montage & ERD tests
├── docs/                             # Architecture, dataset/model cards, threat model, pilot protocol
├── .env.example                      # Environment variable template (.env is gitignored)
├── docker-compose.yml                # Container orchestration for neurokey-api
├── Dockerfile                        # Python 3.10 backend container definition
└── requirements.txt                  # Python dependencies
```

---

## Quick Start

### Prerequisites

- **Python** 3.10+
- **Node.js** 18+ and **npm**
- **Git**

### Environment Configuration

Copy `.env.example` to `.env` if you want to customize local settings (never commit `.env`—it is ignored via `.gitignore`):

```bash
git clone https://github.com/arqamnextgen-ai/Neurokey.git
cd Neurokey
cp .env.example .env
```

> **Windows PowerShell:** `Copy-Item .env.example .env`

### Backend Setup (FastAPI)

**Windows (PowerShell):**
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:PYTHONPATH = (Get-Location).Path
python -m uvicorn services.api.main:app --host 0.0.0.0 --port 8000 --reload
```

**macOS / Linux (Bash):**
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
export PYTHONPATH="$(pwd)"
uvicorn services.api.main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend Setup (React + Vite)

In a second terminal:

```bash
cd apps/web
npm install
npm run dev
```

Open **`http://localhost:5175`** in your browser. The FastAPI docs are available at **`http://localhost:8000/docs`**.

---

## UI Modules

| Module | Navigation Label | Purpose |
|---|---|---|
| `HeroSection` & `MotionGraphicsBackground` | **Platform** | Overview landing view with 4D/5D kinetic canvas and scientific scope boundaries |
| `DashboardModule` | **Telemetry** | System KPIs, mean impedance, and 10-20 montage health overview |
| `LiveSignalVisualizer` | **Live Signal** | Real-time 8-channel EEG oscilloscope, intent override, and fault injection |
| `CalibrationModule` | **Calibration** | 12-trial guided motor imagery calibration (`REST`, `LEFT_HAND`, `RIGHT_HAND`, `FEET`) |
| `IntentDecoderModule` | **Decoder** | Live classification, Shannon entropy, abstention gating, and human approval modal |
| `CommunicationWorkspace` | **Workspace** | Assistive phrase composer and speech synthesis preview |
| `ModelLabModule` | **Model Lab** | Confusion matrix, per-class metrics, and Random Forest vs Linear SVM vs 1D-CNN benchmarks |
| `SessionHistoryModule` | **History** | Session logs, metadata export, and record management |
| `ConsentPrivacyModule` | **Privacy** | Revocable consent controls, raw storage toggle, GDPR JSON export, and data purge |
| `IntegrationsModule` | **Agent Bridge** | Scoped AI assistant connector (`ScopedAssistantBridge`) with multi-step plan approval |
| `DocumentationModule` | **Docs** | In-app model card, dataset card, threat model, and disclaimers |
| `AdminAuditModule` | **Admin** | Structured audit trail ledger and hardware diagnostics |

---

## API & WebSocket Reference

| Method & Path | Description |
|---|---|
| `GET /api/health` | Gateway health, adapter diagnostics, model status, and active session state |
| `GET /api/metadata` | Device montage metadata, preprocessor specs, and scientific disclaimer |
| `POST /api/session/start` \| `pause` \| `stop` | Manage acquisition session lifecycle |
| `GET /api/session/status` | Retrieve current session state and last prediction |
| `POST /api/signal/intent-override` | Override simulated motor-imagery state (`REST`, `LEFT_HAND`, `RIGHT_HAND`, `FEET`) |
| `POST /api/signal/fault-injection` | Toggle simulated packet dropouts and physiological artifacts |
| `POST /api/inference/predict` | Run preprocessing + inference on a 250-sample window with abstention check |
| `GET /api/actions/allowlist` \| `pending` \| `history` | Inspect allowlisted actions, pending approvals, and execution log |
| `POST /api/actions/dispatch` | Dispatch a decoded intent through `SafeActionEngine` |
| `POST /api/actions/approve/{request_id}` \| `cancel/{request_id}` | Human-in-the-loop approval or cancellation for consequential actions |
| `POST /api/calibration/start` \| `advance` \| `cancel` | Control the 12-trial guided calibration session |
| `GET /api/calibration/status` | Query active calibration progress |
| `GET /api/consent/status` \| `export` | Inspect consent state or export GDPR-portable JSON bundle |
| `POST /api/consent/grant` \| `revoke` \| `purge` | Grant/revoke participant consent or irreversibly purge stored records |
| `POST /api/assistant/toggle` \| `synthesize-plan` \| `approve-plan/{plan_id}` | Manage the sandboxed AI assistant bridge |
| `GET /api/models/benchmarks` | Retrieve architecture benchmark comparison JSON |
| `GET /api/audit/logs` | Retrieve recent structured audit trail entries |
| `WS /ws/telemetry` | Streams 50-sample (`200 ms`) EEG chunks, predictions, and device health at 5 Hz |

---

## Signal Processing & ML Benchmarks

Benchmark comparison from `services/inference/model_artifacts/neural_benchmark_report.json` on the synthetic 4-class motor-imagery dataset (`NK-SYNTH-MI-8CH`, 32 Welch relative bandpower features across Delta, Theta, Alpha/Mu, and Beta):

| Architecture | Input Features | Balanced Accuracy (Synthetic) | Latency (ms) | Parameters | Production Recommendation |
|---|---|---:|---:|---:|---|
| **Random Forest** (`v1.0.0-rf-baseline`) | 32 Welch PSD Bands | 98.5% | 2.4 ms | 48,200 | Primary |
| **Linear SVM** | 32 Welch PSD Bands | 96.2% | 1.1 ms | 132 | Fallback |
| **1D-CNN / EEGNet** | Raw Time Series (`8 × 250`) | 94.1% | 14.8 ms | 18,450 | Research Benchmark Only |

> **Note:** All benchmark metrics are derived from synthetic electrophysiological signals; no claims of clinical efficacy or real-world biological accuracy are made.

---

## Automated Test Suite

Run unit and safety tests with `pytest`:

```powershell
# Windows PowerShell
$env:PYTHONPATH = (Get-Location).Path
.\venv\Scripts\python.exe -m pytest -v tests/
```

```bash
# macOS / Linux
PYTHONPATH="$(pwd)" pytest -v tests/
```

Test suites:
- `tests/safety/test_safety_actions.py` — Consequential action 2-step approval enforcement, low-risk navigation execution, invalid/abstain intent blocking, and consent revocation lifecycle.
- `tests/unit/test_preprocessing.py` — 50 Hz notch filter attenuation and relative bandpower normalization.
- `tests/unit/test_signal.py` — Deterministic seed reproducibility, 8-channel voltage bounds, and contralateral mu-rhythm desynchronization.

To verify the frontend production build:

```bash
cd apps/web
npm run build
```

---

## Docker Deployment

Build and launch the FastAPI gateway container:

```bash
docker-compose up --build -d
```

Verify service health:

```bash
curl http://localhost:8000/api/health
```

---

## Documentation Index

- [Architecture Overview](docs/architecture.md)
- [Dataset Card (`NK-SYNTH-MI-8CH`)](docs/dataset-card.md)
- [Model Card (`v1.0.0-rf-baseline`)](docs/model-card.md)
- [Threat Model & Security Posture](docs/threat-model.md)
- [Controlled Pilot Protocol (Phase 20)](docs/pilot-protocol.md)
- [20-Phase Implementation Status](docs/phase-status.md)
- [Implementation Plan](docs/implementation-plan.md)
- [Initial Audit](docs/initial-audit.md)

---

## License & Disclaimer

NeuroKey is developed for brain-computer interface research and assistive interaction engineering. It is **not** a medical device and must not be used for clinical diagnosis, treatment, or autonomous control of high-risk physical or financial systems.
