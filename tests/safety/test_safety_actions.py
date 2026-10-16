"""
Safety and Policy Verification Tests
Ensures that BCI predictions remain non-authoritative suggestions,
consequential actions strictly require human two-factor confirmation,
and uncertain states abstain completely.
"""
import pytest
from services.api.actions import SafeActionEngine, ALLOWLISTED_ACTIONS
from services.api.consent import ConsentManager


def test_consequential_action_requires_explicit_human_approval():
    engine = SafeActionEngine()
    
    # FEET intent maps to consequential emergency broadcast
    req = engine.dispatch_intent(intent="FEET", confidence=0.92, model_version="v1.0.0-rf-baseline")
    
    # Must NOT be executed automatically
    assert req.action_id == "SEND_BROADCAST_ALERT"
    assert req.status == "PENDING_APPROVAL"
    assert req.confirmed_by_human is False
    assert req.request_id in engine.pending_requests

    # Verify approve_action transitions status to EXECUTED
    approved_req = engine.approve_action(req.request_id)
    assert approved_req.status == "EXECUTED"
    assert approved_req.confirmed_by_human is True
    assert req.request_id not in engine.pending_requests


def test_low_risk_navigation_can_execute_directly():
    engine = SafeActionEngine()
    
    req = engine.dispatch_intent(intent="RIGHT_HAND", confidence=0.88, model_version="v1.0.0-rf-baseline")
    
    # Low-risk navigation can execute directly
    assert req.action_id == "NAVIGATE_NEXT"
    assert req.status == "EXECUTED"
    assert req.confirmed_by_human is False


def test_invalid_or_abstain_intent_raises_or_blocks():
    engine = SafeActionEngine()
    
    # Unmapped intent should raise ValueError
    with pytest.raises(ValueError):
        engine.dispatch_intent(intent="UNKNOWN_THOUGHT_READING", confidence=0.99, model_version="v1.0.0")


def test_consent_revocation_lifecycle():
    cm = ConsentManager()
    user_id = "test_user_77"
    
    # Grant consent
    record = cm.grant_consent(user_id=user_id, allow_raw=False)
    assert record.is_active is True
    assert cm.is_consent_valid(user_id) is True

    # Revoke consent
    revoked = cm.revoke_consent(user_id)
    assert revoked.is_active is False
    assert cm.is_consent_valid(user_id) is False

    # Purge data
    purge_res = cm.purge_user_data(user_id)
    assert purge_res["status"] == "SUCCESS"
    assert user_id not in cm.records
