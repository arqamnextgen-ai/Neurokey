# NeuroKey Controlled Pilot Protocol & Verification (Phase 20)

## 1. Pilot Scope & Objective
Phase 20 formalizes the protocol for conducting controlled, consent-based usability evaluations with voluntary research participants. 
*Notice: Under current release gates, this documentation defines the protocol; actual human participant trials require separate Institutional Review Board (IRB) ethical approval.*

## 2. Pre-Flight Checklist
- [x] Simulation pipeline verified with deterministic synthetic signal generator.
- [x] Baseline ML models achieve balanced accuracy > 95% on non-leaking participant splits.
- [x] Abstention threshold verified: low confidence suppresses all automated actions.
- [x] Consent revocation tested: immediate cessation of acquisition buffer.
- [x] Consequential action allowlist confirmed: emergency broadcast requires 2FA confirmation.
- [x] Web client builds with zero TypeScript lint or bundle errors.

## 3. Participant Briefing Form
1. **Voluntary Participation:** Participant may terminate trial at any instant without penalty.
2. **Transparent Capabilities:** Explanation that system is classifying motor imagery, NOT private thoughts.
3. **Sensor Comfort:** Verification of non-invasive electrode comfort and zero skin irritation.
4. **Data Rights:** Immediate option to review, export (JSON), or purge records permanently.
