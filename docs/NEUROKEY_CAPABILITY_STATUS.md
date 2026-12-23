# ASTROPIC NeuroKey — Verified Capability Status (`NEUROKEY_CAPABILITY_STATUS.md`)

| Capability | Classification | Notes |
|---|---|---|
| **8-Channel 10-20 Signal Acquisition (`BaseEEGAdapter`)** | `IMPLEMENTED (SIMULATED)` | Deterministic `MockSignalAdapter` active; physical hardware driver is an extension point |
| **Signal Quality & Fault Injection** | `IMPLEMENTED (SIMULATED)` | Simulated impedance, SNR, clipping, and packet dropouts |
| **Preprocessing Pipeline (`0.5–40 Hz` Bandpass + `50 Hz` Notch + Welch PSD)** | `IMPLEMENTED` | Verified by `tests/unit/test_preprocessing.py` |
| **4-Class Motor Imagery Classifier (`model.pkl` Random Forest)** | `IMPLEMENTED (SYNTHETIC)` | Trained on `NK-SYNTH-MI-8CH`; 100% synthetic split accuracy is **not** clinical accuracy |
| **Uncertainty & Abstention Gate (Shannon Entropy + Threshold)** | `IMPLEMENTED` | Suppresses dispatch when confidence < threshold or quality is `POOR` |
| **1D-CNN / EEGNet Comparison** | `ILLUSTRATIVE REFERENCE` | Static reference JSON comparison; no live PyTorch/TF training loop in repo |
| **Unrestricted Thought-to-Text / Inner Speech Decoding** | `NOT IMPLEMENTED / OUT OF SCOPE` | Task-bounded 4-class intent mapping only |
| **Human-in-the-Loop Safe Action Engine** | `IMPLEMENTED` | Consequential actions require explicit human approval |
| **12-Trial Guided Calibration** | `IMPLEMENTED (IN-MEMORY)` | State machine via `/api/calibration/*` |
| **Consent, GDPR Export, Purge & Audit Ledger** | `IMPLEMENTED (IN-MEMORY)` | Resets on backend restart; no persistent DB yet |
| **Scoped AI Assistant Bridge (`AURIX` stub)** | `EXPERIMENTAL (DISABLED BY DEFAULT)` | Sandbox template plan preview only |
| **Physical Hardware Drivers (OpenBCI, LSL, g.tec, etc.)** | `PROPOSED` | Future adapter implementations |
| **Persistent Database & OAuth/RBAC Auth** | `PROPOSED` | Not yet implemented |
| **Clinical / Medical-Device Certification** | `NOT APPLICABLE` | Exploratory research platform only |
