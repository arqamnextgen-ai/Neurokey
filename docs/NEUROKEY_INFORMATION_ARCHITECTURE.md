# ASTROPIC NeuroKey — Information Architecture (`NEUROKEY_INFORMATION_ARCHITECTURE.md`)

## Public Research Website Routes (Hash-free History API Routing)
- `/` — Cinematic hero, positioning, verified capabilities overview, research pillars
- `/about` — ASTROPIC organisation mission & human-centred neurotechnology principles
- `/neurokey` — Product introduction & system boundaries
- `/technology` — Interactive Signal-to-Interaction pipeline diagram (implemented vs proposed)
- `/research` — Research methodology, synthetic dataset caveats, publications index
- `/brain-computer-interface` — Non-invasive 10-20 BCI fundamentals
- `/neural-signals` — Acquisition, 0.5–40 Hz filtering, 50 Hz notch, Welch PSD
- `/thought-to-text` — Task-bounded motor-imagery research vs unrestricted decoding disclaimer
- `/assistive-technology` — Communication workspace & human-in-the-loop safety design
- `/accessibility` — High contrast, keyboard navigation, reduced-motion, non-color status
- `/privacy` — Privacy architecture, zero raw egress, consent lifecycle
- `/roadmap` — Phased roadmap clearly separating Implemented / Experimental / Proposed
- `/contact` — Research collaboration & responsible disclosure details

## NeuroKey Application Routes (`/app/*`)
- `/app` (Overview) — Connected adapter status, input source (`SIMULATED`), recent sessions, system health
- `/app/signal-lab` — Live 8-channel oscilloscope, channel selector, time-window scrubber (4D-style), fault injection, quality metrics
- `/app/models` — Trained Random Forest baseline info, abstention threshold, confusion matrix, reference benchmark comparison
- `/app/workspace` — Thought-to-text task-bounded interaction workspace with uncertainty display, user correction, speech preview & action approval
- `/app/calibration` — 12-trial guided motor-imagery calibration protocol
- `/app/library` — Research library: sessions, `NK-SYNTH-MI-8CH` dataset card, model card, threat model, pilot protocol
- `/app/privacy` — Interactive consent manager, JSON export, purge, audit log, scoped AI bridge toggle
