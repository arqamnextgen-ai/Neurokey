# ASTROPIC NeuroKey — Privacy & Consent UX (`NEUROKEY_PRIVACY_AND_CONSENT_UX.md`)

## Guiding Principle
Neural data—even simulated research proxies—must be treated as **high-sensitivity data**. Consent is explicit, understandable, granular, and immediately revocable.

## Core UX Controls
1. **Persistent Recording / Stream Indicator:** Header always shows whether streaming is `ACTIVE (SIMULATED)` or `PAUSED`.
2. **Explicit Consent Flow:** Participants opt in to defined purposes (`RESEARCH_SIMULATION`, `LOCAL_SIGNAL_PROCESSING`, `MODEL_INFERENCE`, `ASSISTIVE_COMMUNICATION`). Raw waveform storage is **OFF by default**.
3. **One-Click Revocation:** Immediately transitions consent status to inactive and logs `CONSENT_REVOKED` in the audit trail.
4. **User-Controlled Export & Purge:** GDPR-portable JSON export and irreversible purge endpoint (`/api/consent/purge`).
5. **Consequential Action Gate:** Low-risk actions execute directly; consequential actions (`SEND_BROADCAST_ALERT`, `PURGE_STORED_DATA`) require deliberate human confirmation.
6. **Zero Raw Egress:** Raw bioelectric arrays are never sent to external LLMs or third-party cloud APIs.
