"""
NeuroKey Scoped AI Assistant Bridge & AURIX Connector
Stage A: Converts confirmed BCI classifications into text commands.
Stage B: Generates multi-step workflow plans for human preview and explicit approval.
Stage C: Sandboxed execution with capability isolation and zero raw-EEG leakage.
"""
from typing import Dict, List, Optional
from pydantic import BaseModel, Field
import time
import uuid


class PlanStep(BaseModel):
    step_id: int
    action: str
    target: str
    requires_approval: bool
    status: str = "PENDING"  # "PENDING", "APPROVED", "EXECUTED", "REJECTED"


class AgentWorkflowPlan(BaseModel):
    plan_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    original_intent: str
    synthesized_prompt: str
    steps: List[PlanStep]
    created_at: float = Field(default_factory=time.time)
    status: str = "WAITING_FOR_USER_REVIEW"  # "WAITING_FOR_USER_REVIEW", "EXECUTED", "CANCELLED"
    sandbox_mode: bool = True
    scopes_requested: List[str] = ["ui.preview", "speech.synthesize"]


class ScopedAssistantBridge:
    def __init__(self, is_enabled: bool = False):
        self.is_enabled = is_enabled
        self.plans: Dict[str, AgentWorkflowPlan] = {}

    def enable_service(self, enabled: bool = True):
        self.is_enabled = enabled

    def synthesize_plan_from_intent(self, confirmed_intent: str, text_context: str = "") -> Optional[AgentWorkflowPlan]:
        if not self.is_enabled:
            return None

        # Template dictionary for confirmed BCI commands
        intent_templates = {
            "NAVIGATE_NEXT": {
                "prompt": "Advance to next communication symbol page",
                "steps": [
                    PlanStep(step_id=1, action="PAGE_ADVANCE", target="communication_workspace", requires_approval=False)
                ]
            },
            "SELECT_PHRASE": {
                "prompt": f"Append active phrase buffer: '{text_context}'",
                "steps": [
                    PlanStep(step_id=1, action="APPEND_PHRASE", target="composer_view", requires_approval=False),
                    PlanStep(step_id=2, action="UPDATE_WORD_PREDICTOR", target="lm_cache", requires_approval=False)
                ]
            },
            "SEND_BROADCAST_ALERT": {
                "prompt": "Urgent Caregiver Assistance Alert Requested",
                "steps": [
                    PlanStep(step_id=1, action="SYNTHESIZE_SPEECH", target="audio_speaker", requires_approval=True),
                    PlanStep(step_id=2, action="NOTIFY_CAREGIVER", target="sms_gateway_sandbox", requires_approval=True)
                ]
            }
        }

        template = intent_templates.get(confirmed_intent, {
            "prompt": f"Execute action based on intent: {confirmed_intent}",
            "steps": [
                PlanStep(step_id=1, action="LOG_EVENT", target="audit_store", requires_approval=False)
            ]
        })

        plan = AgentWorkflowPlan(
            original_intent=confirmed_intent,
            synthesized_prompt=template["prompt"],
            steps=template["steps"],
            sandbox_mode=True
        )
        self.plans[plan.plan_id] = plan
        return plan

    def approve_and_execute_plan(self, plan_id: str) -> Optional[AgentWorkflowPlan]:
        if plan_id in self.plans:
            plan = self.plans[plan_id]
            plan.status = "EXECUTED"
            for step in plan.steps:
                step.status = "EXECUTED"
            return plan
        return None
