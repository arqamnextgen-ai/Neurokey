"""
NeuroKey Safe Intent Action Engine & Human-in-the-Loop Verification
Guarantees that predictions are suggestions, NOT autonomous authorizations.
Enforces an allowlist and strict human confirmation gates for consequential actions.
"""
from typing import Dict, List, Optional
from pydantic import BaseModel, Field
import time
import uuid


class ActionDefinition(BaseModel):
    action_id: str
    label: str
    description: str
    is_consequential: bool  # Consequential actions MUST require explicit human confirmation
    requires_approval: bool
    scope: str


ALLOWLISTED_ACTIONS: Dict[str, ActionDefinition] = {
    "NAVIGATE_NEXT": ActionDefinition(
        action_id="NAVIGATE_NEXT",
        label="Navigate Next",
        description="Advance to the next UI card or item.",
        is_consequential=False,
        requires_approval=False,
        scope="ui.read"
    ),
    "NAVIGATE_PREV": ActionDefinition(
        action_id="NAVIGATE_PREV",
        label="Navigate Previous",
        description="Go back to the previous UI card or item.",
        is_consequential=False,
        requires_approval=False,
        scope="ui.read"
    ),
    "SELECT_PHRASE": ActionDefinition(
        action_id="SELECT_PHRASE",
        label="Select Phrase",
        description="Add communicative word/phrase to text composer buffer.",
        is_consequential=False,
        requires_approval=False,
        scope="workspace.write"
    ),
    "SEND_BROADCAST_ALERT": ActionDefinition(
        action_id="SEND_BROADCAST_ALERT",
        label="Broadcast Emergency / Help Alert",
        description="Transmit synthesized emergency alert to caregiver network.",
        is_consequential=True,
        requires_approval=True,
        scope="external.notify"
    ),
    "PURGE_STORED_DATA": ActionDefinition(
        action_id="PURGE_STORED_DATA",
        label="Purge Stored Telemetry",
        description="Irreversibly delete recorded calibration and session logs.",
        is_consequential=True,
        requires_approval=True,
        scope="data.admin"
    )
}


class ActionRequest(BaseModel):
    request_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    action_id: str
    target: str
    created_at: float = Field(default_factory=time.time)
    status: str = "PENDING_APPROVAL"  # "PENDING_APPROVAL", "EXECUTED", "CANCELLED", "REJECTED"
    confidence: float
    model_version: str
    confirmed_by_human: bool = False
    details: Dict[str, str] = {}


class SafeActionEngine:
    def __init__(self):
        self.pending_requests: Dict[str, ActionRequest] = {}
        self.executed_history: List[ActionRequest] = []

    def dispatch_intent(self, intent: str, confidence: float, model_version: str, target: str = "workspace") -> ActionRequest:
        # Mapping intent to allowlisted action
        intent_map = {
            "RIGHT_HAND": "NAVIGATE_NEXT",
            "LEFT_HAND": "NAVIGATE_PREV",
            "SELECT": "SELECT_PHRASE",
            "FEET": "SEND_BROADCAST_ALERT",
            "REST": None
        }

        action_id = intent_map.get(intent)
        if not action_id or action_id not in ALLOWLISTED_ACTIONS:
            raise ValueError(f"Intent {intent} does not map to any allowlisted action.")

        defn = ALLOWLISTED_ACTIONS[action_id]
        req = ActionRequest(
            action_id=action_id,
            target=target,
            confidence=confidence,
            model_version=model_version,
            details={"description": defn.description, "scope": defn.scope}
        )

        if not defn.requires_approval:
            # Low-risk action can execute automatically
            req.status = "EXECUTED"
            req.confirmed_by_human = False
            self.executed_history.append(req)
        else:
            # Consequential action MUST wait for human confirmation
            req.status = "PENDING_APPROVAL"
            self.pending_requests[req.request_id] = req

        return req

    def approve_action(self, request_id: str) -> Optional[ActionRequest]:
        if request_id in self.pending_requests:
            req = self.pending_requests.pop(request_id)
            req.status = "EXECUTED"
            req.confirmed_by_human = True
            self.executed_history.append(req)
            return req
        return None

    def cancel_action(self, request_id: str) -> Optional[ActionRequest]:
        if request_id in self.pending_requests:
            req = self.pending_requests.pop(request_id)
            req.status = "CANCELLED"
            self.executed_history.append(req)
            return req
        return None
