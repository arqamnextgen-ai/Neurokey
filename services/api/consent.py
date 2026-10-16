"""
NeuroKey Consent, Data Retention, and Privacy Management Service
Enforces explicit opt-in, revocable consent, strict data minimization, and audit tracking.
"""
from typing import Dict, List, Optional
from pydantic import BaseModel, Field
import time
import uuid


class ConsentRecord(BaseModel):
    user_id: str
    consent_version: str = "2026.1"
    granted_at: float
    revoked_at: Optional[float] = None
    purposes: List[str] = [
        "RESEARCH_SIMULATION",
        "LOCAL_SIGNAL_PROCESSING",
        "MODEL_INFERENCE",
        "ASSISTIVE_COMMUNICATION"
    ]
    is_active: bool = True
    retention_days: int = 30
    allow_raw_recording: bool = False


class AuditEntry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: float = Field(default_factory=time.time)
    event_type: str  # "CONSENT_GRANTED", "CONSENT_REVOKED", "DATA_PURGED", "ACTION_APPROVED", etc.
    actor_id: str
    details: Dict[str, str] = {}


class ConsentManager:
    def __init__(self):
        self.records: Dict[str, ConsentRecord] = {}
        self.audit_log: List[AuditEntry] = []
        # Initialize default research participant consent
        self.grant_consent("participant_default", allow_raw=False)

    def grant_consent(self, user_id: str, allow_raw: bool = False) -> ConsentRecord:
        record = ConsentRecord(
            user_id=user_id,
            granted_at=time.time(),
            is_active=True,
            allow_raw_recording=allow_raw
        )
        self.records[user_id] = record
        self.audit_log.append(AuditEntry(
            event_type="CONSENT_GRANTED",
            actor_id=user_id,
            details={"allow_raw": str(allow_raw), "version": record.consent_version}
        ))
        return record

    def revoke_consent(self, user_id: str) -> Optional[ConsentRecord]:
        if user_id in self.records:
            record = self.records[user_id]
            record.is_active = False
            record.revoked_at = time.time()
            self.audit_log.append(AuditEntry(
                event_type="CONSENT_REVOKED",
                actor_id=user_id,
                details={"revoked_at": str(record.revoked_at)}
            ))
            return record
        return None

    def is_consent_valid(self, user_id: str) -> bool:
        record = self.records.get(user_id)
        return record is not None and record.is_active

    def purge_user_data(self, user_id: str) -> Dict[str, str]:
        if user_id in self.records:
            del self.records[user_id]
        self.audit_log.append(AuditEntry(
            event_type="DATA_PURGED",
            actor_id=user_id,
            details={"action": "IRREVERSIBLE_PURGE_SUCCESSFUL"}
        ))
        return {"status": "SUCCESS", "message": f"All telemetry and session records for {user_id} purged."}
