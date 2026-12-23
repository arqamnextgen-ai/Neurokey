# NEUROKEY — Design & Capability Audit (`NEUROKEY_DESIGN_AUDIT.md`)

**Parent Organisation:** ASTROPIC  
**Product:** ASTROPIC NeuroKey  
**Audit Date:** December 2026  
**Repository:** `https://github.com/arqamnextgen-ai/Neurokey`

---

## 1. Existing Architecture Summary

| Layer | Technology | Entry Point | Verified Status |
|---|---|---|---|
| **Frontend Web App** | React 19, TypeScript 6, Vite 8, Tailwind CSS v4, Lucide React | `apps/web/src/App.tsx` | Implemented (built with Vite, served on port `5175`) |
| **Backend Gateway** | FastAPI, Uvicorn, Pydantic v2, WebSockets | `services/api/main.py` | Implemented (port `8000`, `/api/*` + `/ws/telemetry`) |
| **Signal Layer** | NumPy, abstract `BaseEEGAdapter`, seeded `MockSignalAdapter` | `services/signal/adapter.py`, `services/signal/generator.py` | **Simulation Only** (8-channel 10-20 @ 250 Hz) |
| **DSP / Preprocessing** | SciPy Butterworth 4th-order bandpass (0.5–40 Hz) + 50 Hz IIR notch (Q=30) + Welch PSD | `services/inference/preprocessor.py` | Implemented (`1.2.0-butterworth-welch`) |
| **ML Inference** | scikit-learn Random Forest (`model.pkl`), GroupKFold evaluation | `services/inference/train_baselines.py` | Implemented on **synthetic data only** |
| **Neural Benchmarks** | Static reference JSON comparison | `services/inference/model_artifacts/neural_benchmark_report.json` | **Illustrative Reference** (not live PyTorch/TF training) |
| **Safety & Actions** | Allowlisted `SafeActionEngine` with human approval gate | `services/api/actions.py` | Implemented (in-memory) |
| **Calibration** | 12-trial guided motor-imagery state machine | `services/api/calibration.py` | Implemented (in-memory) |
| **Consent & Privacy** | `ConsentManager` with grant/revoke/purge/export + audit log | `services/api/consent.py` | Implemented (in-memory) |
| **AI Assistant Bridge** | `ScopedAssistantBridge` (disabled by default) | `services/api/assistant.py` | Implemented (sandboxed template stub) |
| **Tests** | `pytest` (9 passing unit & safety tests) | `tests/` | Verified PASS |

---

## 2. Critical Scientific Integrity Findings

1. **No Physical EEG Hardware Connected:** `BaseEEGAdapter` defines the hardware contract, but only `MockSignalAdapter` (deterministic synthetic simulation) is implemented. All UI views must prominently disclose **`SIMULATED SIGNAL`**.
2. **Synthetic Baseline Accuracy Caveat:** In `services/inference/model_artifacts/benchmark_report.json`, Logistic Regression, Linear SVM, and Random Forest all achieve `1.0` (`100%`) balanced accuracy on the 720-trial synthetic dataset (`6 participants × 30 trials × 4 classes`) because the simulated contralateral mu-rhythm attenuation is cleanly separable. This **must not** be presented as real-world human BCI accuracy.
3. **Illustrative Deep-Learning Comparison:** `neural_benchmark_report.json` reports static reference figures (RF `98.5%`, Linear SVM `96.2%`, 1D-CNN/EEGNet `94.1%`) rather than live neural-network training artifacts. The UI must label these clearly as **Reference Benchmark Comparison**.
4. **No Persistent Database or Auth:** Session records, calibration sessions, consent records, action history, and audit entries live in Python process memory and reset on server restart.
5. **No Unrestricted Thought-to-Text:** Decoding is strictly bounded to 4 motor-imagery classes (`REST`, `LEFT_HAND`, `RIGHT_HAND`, `FEET`) mapped to allowlisted navigation/communication actions.

---

## 3. Redesign Diagnosis (Before → After)

| Area | Previous State | Redesign Target |
|---|---|---|
| **Brand Positioning** | Standalone `NEUROKEY` with crimson/ivory theme (`#8b0000` / `#fbfbf9`) | **ASTROPIC NeuroKey** with scientific neurotechnology palette (`#101B2D`, `#F7F8F7`, `#3C9B91`, `#69B9C8`, `#8277B5`) |
| **Typography** | Bodoni Moda + Tenor Sans + JetBrains Mono | **Didot + Sora** (display), **Source Serif 4** (editorial/research), **Inter + Didot** (UI), **IBM Plex Mono** (telemetry/metadata) |
| **Imagery** | CSS gradients and decorative canvas only | Locally stored scientific photography & Nature-style minimal contour textures with source/licence metadata |
| **Public Website** | Single hero + dashboard tab swap | Full public research site routes (`/`, `/about`, `/neurokey`, `/technology`, `/research`, `/brain-computer-interface`, `/neural-signals`, `/thought-to-text`, `/assistive-technology`, `/accessibility`, `/privacy`, `/roadmap`, `/contact`) |
| **3D & 4D-Style Motion** | Flat kinetic particle background | Interactive **3D Neural Pathway Canvas** (with 2D fallback & reduced motion) + **4D-style time-window signal explorer** |
| **Application Workspace** | 12 disparate tabs | Structured **NeuroKey Application** with Overview, Signal Laboratory, Model Workspace, Thought-to-Text Interaction Workspace, Research Library, Calibration, and Privacy & Consent |
| **Status Accessibility** | Heavily color-coded badges | Always paired with explicit text labels + icons (never color alone) |
