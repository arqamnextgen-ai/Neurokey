# NEUROKEY: Research-Grade Brain-Computer Interface Platform

> **Editorial luxury, enterprise-grade aesthetic matching Astropic design principles.**  
> Built and validated through all 20 phases with strict scientific honesty, deterministic electrophysiology simulation, verifiable uncertainty abstention, and human-in-the-loop safety gating.

---

## 1. Quick Start

### Prerequisites
- Node.js v18+ (verified on Node v24.13.0)
- Python 3.10+
- PowerShell (Windows) or Bash (macOS/Linux)

### Installation & Local Setup

```bash
# 1. Clone repository and navigate to root
cd e:\NEUROKEY

# 2. Setup Python Virtual Environment and install backend dependencies
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt  # Or install: fastapi uvicorn numpy scipy scikit-learn pytest pydantic httpx websockets

# 3. Setup Frontend dependencies
cd apps/web
npm install
```

### Running the Services

**Terminal 1 — FastAPI Backend (Port 8000):**
```powershell
$env:PYTHONPATH="E:\NEUROKEY"
.\venv\Scripts\uvicorn.exe services.api.main:app --host 0.0.0.0 --port 8000 --reload
```

**Terminal 2 — Vite React Frontend (Port 5175):**
```powershell
cd apps/web
npm run dev
```

Visit **`http://localhost:5175`** in your browser.

---

## 2. Core Scientific & Safety Principles

1. **Deterministic Bioelectric Simulation:**  
   NeuroKey runs an 8-channel 10-20 montage (`F3, F4, C3, C4, P3, P4, O1, O2`) simulating rhythmic cortical oscillations (Alpha, Mu, Beta, Theta), ocular blink deflections, EMG noise, and contralateral Event-Related Desynchronization (ERD).
2. **Abstention by Design:**  
   Whenever prediction confidence falls below the configurable threshold (default 65%) or signal-to-noise ratio degrades, the system permanently enters `ABSTAIN / UNCERTAIN` state, suppressing all automated action dispatches.
3. **Human-in-the-Loop Action Approval:**  
   Low-risk UI navigation executes seamlessly. Consequential operations (emergency alerts, data erasure, external messages) **strictly require deliberate human two-factor verification**.
4. **Data Minimization & Revocable Consent:**  
   Zero raw EEG waveforms are ever egressed to external cloud LLMs. Participants can revoke consent or execute irreversible data purges with one click.

---

## 3. Automated Test Suite

Run unit and safety test suites:

```powershell
$env:PYTHONPATH="E:\NEUROKEY"
.\venv\Scripts\pytest.exe -v tests/
```

Test coverage includes:
- `test_signal.py`: Deterministic seed reproducibility, channel voltage limits, contralateral mu rhythm desynchronization.
- `test_preprocessing.py`: Butterworth 0.5-40Hz bandpass and 50Hz notch filter attenuation.
- `test_safety_actions.py`: Verification that consequential actions cannot execute autonomously, allowlist integrity, and consent revocation.

---

## 4. UI Modules Overview

| Module | Navigation Link | Functionality |
|---|---|---|
| **Overview** | Platform | Editorial luxury Hero, 4D/5D kinetic canvas & video motion background, scientific boundaries. |
| **Telemetry** | Telemetry | System KPI cards, mean impedance, 10-20 montage health. |
| **Live Signal** | Live Signal | Real-time 8-channel oscilloscope, scale adjustment, fault injection. |
| **Calibration** | Calibration | 12-trial guided motor imagery protocol with countdown cues. |
| **Decoder** | Decoder | Real-time classification, entropy metric, abstention slider, approval modal. |
| **Workspace** | Workspace | Assistive vocabulary cards, phrase composer, speech synthesis preview. |
| **Model Lab** | Model Lab | Confusion matrix, per-class F1 metrics, 1D-CNN vs Random Forest benchmarks. |
| **History** | History | Searchable session logs, JSON metadata exporter, record deletion. |
| **Privacy** | Privacy | Revocable consent toggle, raw storage permission, GDPR erasure. |
| **Agent Bridge**| Agent Bridge | Scoped AI assistant connector with multi-step plan review. |
| **Documentation**| Docs | Model cards, dataset cards, threat model, scientific disclaimers. |
| **Admin** | Admin | Immutable structured audit ledger and hardware diagnostics. |

---

## 5. Containerization & Deployment

Build and launch containers:

```bash
docker-compose up --build -d
```

Check health:
```bash
curl http://localhost:8000/api/health
```

---

## 6. License & Disclaimer
NeuroKey is an exploratory BCI interaction and communication platform. It is **not** a certified medical device and does **not** decode unrestricted thoughts. Developed for research and assistive engineering.
