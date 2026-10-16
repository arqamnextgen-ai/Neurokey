# NeuroKey Dataset Card: Synthetic BCI-8CH-MI

## 1. Dataset Summary
- **Dataset Name:** `NK-SYNTH-MI-8CH`
- **Version:** `1.0.0`
- **Data Modality:** Simulated Surface Electroencephalography (EEG)
- **Electrode Placements:** 8 channels following International 10-20 montage: `F3`, `F4`, `C3`, `C4`, `P3`, `P4`, `O1`, `O2`.
- **Sampling Frequency:** 250 Hz
- **Data Provenance:** Deterministically synthesized by `MockSignalAdapter` using calibrated sinusoidal oscillators, 1/f pink noise, and contralateral Event-Related Desynchronization (ERD) dynamics.

## 2. Experimental Paradigm
- **Task Labels:**
  1. `REST`: Quiet open-eyed visual fixation.
  2. `LEFT_HAND`: Kinesthetic motor imagery of left hand clenching (inducing contralateral mu attenuation at C4).
  3. `RIGHT_HAND`: Kinesthetic motor imagery of right hand clenching (inducing contralateral mu attenuation at C3).
  4. `FEET`: Bilateral foot movement motor imagery.
- **Trial Structure:**
  - 1.0 second baseline visual cue.
  - 4.0 seconds continuous task execution epoch.
  - 2.0 seconds inter-trial rest interval.

## 3. Data Governance & Exclusions
- **Personal Data:** Synthetic dataset contains zero participant PII.
- **Artifact Handling:** Frontal leads (F3, F4) include simulated ocular blink deflections (75 $\mu\text{V}$ bell curves) and broadband EMG intrusion for robustness testing.
- **Split Strategy:** GroupKFold stratified strictly by participant seed ID to prevent sample leakage across temporal windows.
