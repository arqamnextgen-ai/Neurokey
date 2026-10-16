# NeuroKey Threat Model & Security Posture

## 1. Asset Classification
1. **Raw Bioelectric Potentials (Highest Sensitivity):** Vulnerable to side-channel fingerprinting. Mitigated by ephemeral in-memory processing with strict zero-egress policy.
2. **Classified User Intent:** Intermediate command tokens. Mitigated by human-in-the-loop approval gates.
3. **Participant Calibration Matrices:** Individual neurophysiological parameters. Stored locally with AES-256 or purged on request.

## 2. Threat Scenarios & Mitigations

| Threat | Threat Agent | Vector | Implemented Mitigation |
|---|---|---|---|
| **Autonomous Action Execution** | Faulty model output | High-entropy classification triggers irreversible action | **Allowlist + 2FA Gate:** Consequential actions require explicit human confirmation. |
| **Raw Biosignal Leakage** | External Cloud AI | Unauthorized API payload egress | **Local Processing:** Raw microvolt signals processed locally in memory. Only confirmed text commands transmitted. |
| **Signal Spoofing / Jitter** | Compromised Stream | Malformed packet timestamps or dropouts | **Acquisition Validator:** Sequence counter tracking and impedance watchdog. |
| **Consent Violation** | Unauthorized Telemetry | Ongoing processing after consent withdrawn | **Revocable Consent Watchdog:** Immediate session termination and irreversible data purge. |
