# NeuroKey Implementation Plan

## 1. Architectural Strategy
NeuroKey is architected as an enterprise-grade Brain-Computer Interface (BCI) research and interaction platform. It enforces absolute scientific honesty: EEG is recognized as noisy, low spatial-resolution surface potentials representing synchronous cortical activity, NOT unrestricted thought reading.

The architecture comprises:
- **`services/api`**: FastAPI high-throughput REST and WebSocket gateway managing session lifecycles, user consent, action authorization, and client telemetry.
- **`services/signal`**: Deterministic synthetic signal generator (`MockSignalAdapter`) simulating 8-channel standard 10-20 placements (F3, F4, C3, C4, P3, P4, O1, O2), realistic artifacts (ocular blinks, myogenic jaw clenches, 50Hz/60Hz mains noise), channel impedance, packet jitter, and recovery mechanisms.
- **`services/inference`**: Preprocessing (bandpass 0.5-40Hz, notch 50Hz, spectral power bands delta/theta/alpha/beta), baseline feature extraction, classification pipeline (Logistic Regression, Linear SVM, Random Forest), uncertainty estimation (entropy and margin), and configurable abstention thresholding.
- **`apps/web`**: Editorial luxury frontend built with React, Vite/Next, Tailwind CSS, Lucide icons, Canvas WebGL/4D-5D motion graphics, and Astropic aesthetic styling. Contains 13 dedicated, connected UI modules:
  1. Landing & Scientific Ethics
  2. Live Telemetry & Session Controller
  3. Signal Quality & Channel Impedance Monitor
  4. Step-by-Step Guided Calibration Lab
  5. Realtime Intent Decoder with Abstention Guarantees
  6. Assistive Communication Workspace
  7. Model Lab, Metrics & Confusion Matrix
  8. Historical Session Explorer & Exporter
  9. Consent Management, Retention & Data Erasure
  10. Scoped AI Assistant & Sandbox Preview
  11. System Configuration & Hardware Preferences
  12. Documentation, Model Cards & Threat Model
  13. Research Admin & Raw Audit Logs

---

## 2. The 20-Phase Implementation Roadmap

1. **Phase 1: Product Definition & Scientific Boundaries**
   - Formalize bounded scope: Motor Imagery (Left Hand, Right Hand, Feet, Rest) and Visual Evoked task labels. Explicitly disclaim thought reading or medical diagnosis.
2. **Phase 2: Requirements & User Journeys**
   - Detail end-to-end user journeys: Onboarding -> Consent -> Sensor Check -> Calibration -> Live Session -> Supervised Intent Action -> Audit.
3. **Phase 3: Architecture & Monorepo Setup**
   - Clean directory layout, pinned dependencies, environment configuration, and test suites.
4. **Phase 4: UI Foundation & Astropic Luxury Design System**
   - Ivory/alabaster canvas (`#fbfbf9`), Oxford midnight navy typography (`#0f172a`), Harvard crimson accents (`#8b0000`), quantum azure code accents (`#0284c7`), Bodoni Moda & Tenor Sans typography, motion graphics background.
5. **Phase 5: Signal Simulation & Replay Engine**
   - Seeded synthetic 8-channel EEG generation with realistic rhythmic dynamics (alpha suppression during motor imagery, mu desynchronization).
6. **Phase 6: Data, Consent & Audit Layer**
   - Explicit revocable consent, data retention policy enforcement, GDPR/HIPAA-aligned export and purge.
7. **Phase 7: EEG Adapter Interface**
   - Standardized `BaseEEGAdapter` abstract class with connect, stream, disconnect, and health status methods.
8. **Phase 8: Acquisition, Quality & Fault Injection**
   - Real-time impedance checks, SNR calculation, packet drop detection, clipping identification, and reconnection recovery.
9. **Phase 9: Preprocessing Pipeline**
   - Butter-worth bandpass filters, notch filter, sliding time-window segmentation, normalization, and band power features.
10. **Phase 10: Dataset & Label Protocol**
    - Provenance specification, task timing paradigms (cue, motor imagery, rest), sample metadata cards.
11. **Phase 11: Baseline ML Pipeline**
    - Supervised classifiers trained on extracted spectral band features with non-leaking participant/session splits.
12. **Phase 12: Neural Network Evaluation & Benchmarks**
    - Comparative benchmarks comparing baseline classifiers against deep temporal topologies (EEGNet baseline specs) with honest empirical reporting.
13. **Phase 13: Inference Service & Abstention Logic**
    - High-performance inference engine returning label, probability distribution, entropy, and explicit `abstain: true` whenever confidence falls below threshold.
14. **Phase 14: Guided Calibration & Personalization**
    - Guided interactive calibration trials recording labeled baseline epochs for participant-specific threshold tuning.
15. **Phase 15: Safe Intent Actions & Human-in-the-Loop**
    - Allowlisted intent-to-action dispatcher. Consequential actions strictly require human two-factor confirmation.
16. **Phase 16: Assistive Communication Workspace**
    - Virtual keyboard/phrase selector driven by confirmed intent tokens, with full phrase composer and safety review.
17. **Phase 17: Scoped AI Assistant Bridge**
    - Optional LLM interpretation layer converting confirmed BCI commands into natural language actions; strictly sandboxed.
18. **Phase 18: Multi-Agent & Sandbox Connector**
    - Standardized agentic tool interface with capability isolation and detailed telemetry.
19. **Phase 19: Security, Privacy, Accessibility & Verification**
    - End-to-end automated tests: unit, integration, safety allowlist verification, WCAG AA contrast check.
20. **Phase 20: Controlled Pilot Protocol & Release Prep**
    - Pilot evaluation documentation, participant briefing forms, rollback instructions, and containerization artifacts.
