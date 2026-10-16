# NeuroKey System Architecture

## 1. System Topology
NeuroKey is structured as a decoupled research and human-in-the-loop interaction platform.

```
                      +---------------------------------------+
                      |       Physical or Mock EEG Device     |
                      |  (8-Channel 10-20: F3,F4,C3,C4...)   |
                      +-------------------+-------------------+
                                          |
                                          v (250 Hz Raw Stream)
                      +---------------------------------------+
                      |         BaseEEGAdapter Contract        |
                      |   [MockSignalAdapter / Hardware SDK]  |
                      +-------------------+-------------------+
                                          |
                      +-------------------v-------------------+
                      |      Signal Acquisition & Quality     |
                      |   Impedance, SNR, Clipping, Dropouts  |
                      +-------------------+-------------------+
                                          |
                      +-------------------v-------------------+
                      |         Preprocessing Pipeline        |
                      |   Butterworth (0.5-40Hz) + Notch 50Hz  |
                      |   Welch Spectral Bandpower (32 Feats) |
                      +-------------------+-------------------+
                                          |
                                          v
      +-----------------------------------+-----------------------------------+
      |                                                                       |
+-----v------------------------+                                +-------------v---------------+
|    ML Inference & Entropy    |                                |    WebSocket Telemetry API  |
|  Random Forest & Linear SVM  |                                |   FastAPI High-Throughput   |
|  Uncertainty / Abstention    |                                +-------------+---------------+
+-----+------------------------+                                              |
      |                                                                       |
+-----v------------------------+                                              |
| Safe Intent Action Engine    |                                              |
| Human Two-Factor Approval    |                                              |
| Strict Allowlist & Audit Log |                                              |
+-----+------------------------+                                              |
      |                                                                       |
      +-----------------------------------+-----------------------------------+
                                          |
                                          v
                      +---------------------------------------+
                      |     NeuroKey Web UI (Apps/Web)        |
                      |  Editorial Luxury + Astropic Aesthetic|
                      |  4D/5D Kinetic Canvas & Video Mesh    |
                      |  13 Connected Interactive Modules     |
                      +---------------------------------------+
```

---

## 2. Core Subsystems

### A. Signal Source & Hardware Isolation
- **Contract:** Defined in `services/signal/adapter.py` via `BaseEEGAdapter`.
- **Implementations:** `MockSignalAdapter` provides seeded, deterministic synthetic EEG generation with physiological components:
  - Alpha rhythms (8-12 Hz occipital/parietal)
  - Mu / Beta rhythms (12-22 Hz sensorimotor) with contralateral Event-Related Desynchronization (ERD)
  - Frontal ocular blinks and high-frequency EMG muscle artifacts
  - Simulated channel disconnections, packet jitter, and clipping.

### B. Signal Processing & Preprocessing Pipeline
- **Bandpass Filter:** 4th-order Butterworth digital filter (0.5 Hz - 40.0 Hz).
- **Notch Filter:** Infinite Impulse Response (IIR) notch filter tuned to 50 Hz mains line hum (Q=30).
- **Feature Extraction:** Welch's Power Spectral Density across 4 canonical clinical bands:
  - Delta: 0.5 - 4.0 Hz
  - Theta: 4.0 - 8.0 Hz
  - Alpha / Mu: 8.0 - 13.0 Hz
  - Beta: 13.0 - 30.0 Hz
  Resulting in a 32-dimensional normalized feature vector across 8 electrodes.

### C. Supervised Machine Learning & Abstention
- **Model Topology:** Random Forest Ensemble (100 estimators) and Linear SVM.
- **Cross-Validation:** GroupKFold stratified by participant ID to eliminate temporal and session data leakage.
- **Uncertainty & Abstention:** Shannon entropy $H = -\sum p_i \log_2(p_i)$ and confidence thresholding ($T = 0.65$).
  - If $\max(P) < T$ or signal quality is `POOR`: State is forced to `ABSTAIN / UNCERTAIN`.
  - **No automated action can ever be dispatched during an abstained state.**

### D. Safe Intent Allowlist & Human Confirmation
- Explicit separation between low-risk operations (in-app scrolling, virtual keyboard selection) and consequential operations (emergency alerts, data purge, external messaging).
- **Rule:** Consequential operations are permanently blocked from automated execution; they require deliberate, human-confirmed 2-step verification.
