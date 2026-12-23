# ASTROPIC NeuroKey

> **Bridging Human Intent and Digital Interaction.**  
> Exploring new interfaces between human neural signals, intelligent computing, and accessible digital experiences.

**ASTROPIC NeuroKey** is a full-stack Brain–Computer Interface (BCI) research and human–computer interaction platform built with **FastAPI**, **SciPy / scikit-learn**, and **React + TypeScript + Tailwind CSS v4**.

> **Scientific & Safety Disclaimer:** ASTROPIC NeuroKey is an exploratory research and assistive-engineering platform. It is **not** a certified medical device, does **not** diagnose neurological conditions, and does **not** decode unrestricted thoughts or inner speech. All active waveforms come from the deterministic synthetic `MockSignalAdapter` (`SIMULATED SIGNAL`).

---

## Live Architecture Overview

- **Public Research Website (13 Routes):** `/`, `/about`, `/neurokey`, `/technology`, `/research`, `/brain-computer-interface`, `/neural-signals`, `/thought-to-text`, `/assistive-technology`, `/accessibility`, `/privacy`, `/roadmap`, `/contact`
- **NeuroKey Application (`/app`):**
  - `/app` — Overview (adapter provenance, backend status, 3D pathway)
  - `/app/signal-lab` — Dark Neural Midnight (`#101B2D`) 8-channel 10–20 oscilloscope, channel selectors, time-window scrubber, blink/dropout fault injection, WebSocket `/ws/telemetry` + client simulation fallback
  - `/app/models` — Random Forest baseline (`model.pkl`), abstention threshold slider, synthetic confusion matrix, illustrative reference comparison
  - `/app/workspace` — Task-bounded Thought-to-Text assistive phrase composer, editable correction buffer, speech preview, human approval gate for consequential alerts
  - `/app/calibration` — 12-trial guided motor-imagery calibration (`REST`, `LEFT_HAND`, `RIGHT_HAND`, `FEET`)
  - `/app/library` — Dataset cards, model cards, threat model, pilot protocol, and capability truthfulness ledger
  - `/app/privacy` — Explicit opt-in consent, one-click revocation, GDPR-portable JSON export, irreversible purge, audit trail, and sandboxed AI bridge toggle

---

## Verified Capability Classification

| Capability | Status | Notes |
|---|---|---|
| 8-Channel 10–20 Signal Acquisition (`BaseEEGAdapter`) | **Implemented (Simulated)** | Deterministic `MockSignalAdapter` @ 250 Hz; hardware drivers are proposed extensions |
| Signal Preprocessing (`0.5–40 Hz` + `50 Hz` Notch + Welch PSD) | **Implemented** | Verified by `tests/unit/test_preprocessing.py` |
| Random Forest Baseline (`model.pkl`) | **Implemented (Synthetic)** | 100% synthetic `GroupKFold` accuracy ≠ real-world biological/clinical accuracy |
| Uncertainty & Abstention Gate (Shannon Entropy) | **Implemented** | Suppresses action dispatch when confidence `< threshold` or quality is `POOR` |
| SafeActionEngine & Human Approval Gate | **Implemented** | Consequential actions require explicit human confirmation |
| 12-Trial Calibration & Consent Lifecycle | **Implemented (In-Memory)** | Resets on backend restart; persistent DB is proposed future work |
| 1D-CNN / EEGNet Comparison | **Illustrative Reference** | Static figures in `neural_benchmark_report.json` |
| Scoped AI Assistant Bridge | **Experimental** | Disabled by default; zero raw EEG egress |
| Physical EEG Hardware / Persistent DB / OAuth | **Proposed** | Not yet implemented |

---

## Brand & Design System

- **Dual Environments:** Dark Neural Midnight (`#101B2D`) for signal analysis & 3D visualisation; Clinical White (`#F7F8F7`) for editorial research, accessibility, and governance.
- **Accents:** Neural Teal (`#3C9B91`), Synaptic Cyan (`#69B9C8`), Cerebral Violet (`#8277B5`), Graphite (`#303A46`), Soft Silver (`#D8E0E5`), Research Sage (`#8AA397`), Signal Amber (`#D4A45F`), Alert Coral (`#C96C72`).
- **Typography:** **Sora** & **Didot** (display), **Source Serif 4** (research/editorial), **Inter** (UI), **IBM Plex Mono** (technical telemetry & metadata).
- **Accessibility:** Colour is never used alone for status; every badge pairs colour with an icon and explicit text label. Includes manual **Motion / Reduced Motion** toggle and **2D Schematic fallback** for the 3D Neural Pathway canvas.

---

## Quick Start

### Prerequisites
- **Python 3.10+**
- **Node.js 18+** and **npm**
- **Git**

### 1. Clone & Environment Setup
Copy `.env.example` to `.env` if you want to customize local settings (`.env` is gitignored and never committed):

```bash
git clone https://github.com/arqamnextgen-ai/Neurokey.git
cd Neurokey
cp .env.example .env
```

*(Windows PowerShell: `Copy-Item .env.example .env`)*

### 2. Backend (FastAPI — Port 8000)
```powershell
# Windows PowerShell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:PYTHONPATH = (Get-Location).Path
python -m uvicorn services.api.main:app --host 127.0.0.1 --port 8000 --reload
```

```bash
# macOS / Linux
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
export PYTHONPATH="$(pwd)"
uvicorn services.api.main:app --host 127.0.0.1 --port 8000 --reload
```

### 3. Frontend (React + Vite — Port 5175)
```bash
cd apps/web
npm install
npm run dev
```

Open **http://localhost:5175** in your browser. API docs are at **http://localhost:8000/docs**.

---

## Automated Tests & Build

```powershell
# Backend unit & safety tests (9/9 passing)
$env:PYTHONPATH = (Get-Location).Path
.\venv\Scripts\python.exe -m pytest -v tests/

# Frontend production build
cd apps/web
npm run build
```

---

## Documentation Index (`docs/`)

### ASTROPIC NeuroKey Redesign Specs
- [Design & Capability Audit](docs/NEUROKEY_DESIGN_AUDIT.md)
- [Brand Identity](docs/NEUROKEY_BRAND_IDENTITY.md)
- [Colour Palette](docs/NEUROKEY_COLOR_PALETTE.md)
- [Typography](docs/NEUROKEY_TYPOGRAPHY.md)
- [Visual Direction](docs/NEUROKEY_VISUAL_DIRECTION.md)
- [Image Asset Inventory](docs/NEUROKEY_IMAGE_ASSET_INVENTORY.md)
- [3D & Motion Guidelines](docs/NEUROKEY_3D_AND_MOTION_GUIDELINES.md)
- [Signal Visualisation Guidelines](docs/NEUROKEY_SIGNAL_VISUALIZATION_GUIDELINES.md)
- [Privacy & Consent UX](docs/NEUROKEY_PRIVACY_AND_CONSENT_UX.md)
- [Information Architecture](docs/NEUROKEY_INFORMATION_ARCHITECTURE.md)
- [Implementation Plan](docs/NEUROKEY_IMPLEMENTATION_PLAN.md)
- [Verified Capability Status](docs/NEUROKEY_CAPABILITY_STATUS.md)

### Engineering & Governance Docs
- [Architecture Overview](docs/architecture.md)
- [Dataset Card (`NK-SYNTH-MI-8CH`)](docs/dataset-card.md)
- [Model Card (`v1.0.0-rf-baseline`)](docs/model-card.md)
- [Threat Model & Security Posture](docs/threat-model.md)
- [Controlled Pilot Protocol](docs/pilot-protocol.md)
- [20-Phase Implementation Status](docs/phase-status.md)

---

## Docker Deployment

```bash
docker-compose up --build -d
curl http://localhost:8000/api/health
```

---

## License & Disclaimer
Developed for brain–computer interface research and assistive-interaction engineering. Not a medical device; do not use for clinical diagnosis or autonomous control of high-risk systems.
