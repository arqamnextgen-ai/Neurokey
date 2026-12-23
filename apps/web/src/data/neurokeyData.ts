/**
 * ASTROPIC NeuroKey — Shared Types, Verified Repository Data & API Helpers
 * Strictly distinguishes:
 *  - IMPLEMENTED (verified in codebase)
 *  - SIMULATED (MockSignalAdapter deterministic synthetic signals)
 *  - ILLUSTRATIVE (static reference benchmark comparison)
 *  - PROPOSED (future architecture extension)
 */

export const API_BASE = 'http://localhost:8000';
export const WS_TELEMETRY_URL = 'ws://localhost:8000/ws/telemetry';

export type PublicRoute =
  | '/'
  | '/about'
  | '/neurokey'
  | '/technology'
  | '/research'
  | '/brain-computer-interface'
  | '/neural-signals'
  | '/thought-to-text'
  | '/assistive-technology'
  | '/accessibility'
  | '/privacy'
  | '/roadmap'
  | '/contact';

export type AppRoute =
  | '/app'
  | '/app/signal-lab'
  | '/app/models'
  | '/app/workspace'
  | '/app/calibration'
  | '/app/library'
  | '/app/privacy';

export type RoutePath = PublicRoute | AppRoute;

export const EEG_CHANNELS = ['F3', 'F4', 'C3', 'C4', 'P3', 'P4', 'O1', 'O2'] as const;
export type EEGChannel = (typeof EEG_CHANNELS)[number];

export const MOTOR_INTENTS = ['REST', 'LEFT_HAND', 'RIGHT_HAND', 'FEET'] as const;
export type MotorIntent = (typeof MOTOR_INTENTS)[number];

export interface PipelineStage {
  id: string;
  order: string;
  title: string;
  subtitle: string;
  status: 'IMPLEMENTED' | 'SIMULATED' | 'EXPERIMENTAL' | 'PROPOSED';
  layer: 'signal' | 'dsp' | 'model' | 'safety' | 'ui';
  detail: string;
  modulePath: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'source',
    order: '01',
    title: 'Signal Source',
    subtitle: '8-Ch 10-20 Montage @ 250 Hz',
    status: 'SIMULATED',
    layer: 'signal',
    detail:
      'Deterministic MockSignalAdapter generates F3, F4, C3, C4, P3, P4, O1, O2 rhythms with contralateral mu ERD and ocular blink artifacts. Physical EEG hardware drivers are extension points.',
    modulePath: 'services/signal/generator.py',
  },
  {
    id: 'acquisition',
    order: '02',
    title: 'Acquisition & Quality',
    subtitle: 'BaseEEGAdapter Contract',
    status: 'IMPLEMENTED',
    layer: 'signal',
    detail:
      'Provider-neutral acquisition interface tracks sequence IDs, impedance (kΩ), SNR (dB), clipping (±240 µV), and simulated packet dropouts.',
    modulePath: 'services/signal/adapter.py',
  },
  {
    id: 'preprocessing',
    order: '03',
    title: 'Preprocessing',
    subtitle: '0.5–40 Hz Bandpass + 50 Hz Notch',
    status: 'IMPLEMENTED',
    layer: 'dsp',
    detail:
      'Zero-phase 4th-order Butterworth bandpass filter and IIR 50 Hz mains notch filter (Q=30) implemented in SciPy.',
    modulePath: 'services/inference/preprocessor.py',
  },
  {
    id: 'features',
    order: '04',
    title: 'Feature Extraction',
    subtitle: 'Welch PSD (32 Relative Features)',
    status: 'IMPLEMENTED',
    layer: 'dsp',
    detail:
      'Extracts normalized Delta (0.5–4 Hz), Theta (4–8 Hz), Alpha/Mu (8–13 Hz), and Beta (13–30 Hz) bandpower across 8 electrodes.',
    modulePath: 'services/inference/preprocessor.py',
  },
  {
    id: 'inference',
    order: '05',
    title: 'Model Inference',
    subtitle: 'Random Forest + Shannon Entropy',
    status: 'IMPLEMENTED',
    layer: 'model',
    detail:
      'Supervised 4-class baseline trained on synthetic NK-SYNTH-MI-8CH trials. Computes posterior probabilities, Shannon entropy, and enforces abstention when confidence < threshold or SNR degrades.',
    modulePath: 'services/api/main.py',
  },
  {
    id: 'classification',
    order: '06',
    title: 'Intent & Safety Gate',
    subtitle: 'SafeActionEngine Allowlist',
    status: 'IMPLEMENTED',
    layer: 'safety',
    detail:
      'Low-risk navigation executes directly; consequential actions (emergency alerts, data purge) require deliberate human approval. Abstained states suppress all dispatch.',
    modulePath: 'services/api/actions.py',
  },
  {
    id: 'interaction',
    order: '07',
    title: 'User-Facing Interaction',
    subtitle: 'Assistive Workspace & Research UI',
    status: 'IMPLEMENTED',
    layer: 'ui',
    detail:
      'Task-bounded phrase composer with user correction, uncertainty visibility, calibration workflow, and optional sandboxed AI bridge.',
    modulePath: 'apps/web/src/App.tsx',
  },
];

export const VERIFIED_CAPABILITIES = [
  {
    area: '8-Channel EEG Adapter Contract',
    status: 'IMPLEMENTED',
    provenance: 'SIMULATION ONLY',
    notes: 'BaseEEGAdapter abstract contract with deterministic MockSignalAdapter (250 Hz, 10-20).',
  },
  {
    area: 'Digital Filtering & Welch PSD Features',
    status: 'IMPLEMENTED',
    provenance: 'VERIFIED (PYTEST)',
    notes: 'Butterworth 0.5–40 Hz bandpass, 50 Hz notch (Q=30), 32 normalized bandpower features.',
  },
  {
    area: 'Baseline Motor Imagery Classifier (model.pkl)',
    status: 'IMPLEMENTED',
    provenance: 'SYNTHETIC DATA',
    notes: 'RandomForest (100 trees) trained on 720 synthetic trials; 100% synthetic split ≠ clinical accuracy.',
  },
  {
    area: 'Uncertainty & Abstention Gate',
    status: 'IMPLEMENTED',
    provenance: 'VERIFIED (PYTEST)',
    notes: 'Shannon entropy + configurable confidence threshold (default 0.65) + POOR SNR suppression.',
  },
  {
    area: 'Human-in-the-Loop SafeActionEngine',
    status: 'IMPLEMENTED',
    provenance: 'VERIFIED (PYTEST)',
    notes: 'Consequential actions require explicit human confirmation; allowlist strictly enforced.',
  },
  {
    area: '12-Trial Guided Calibration State Machine',
    status: 'IMPLEMENTED',
    provenance: 'IN-MEMORY',
    notes: 'REST, LEFT_HAND, RIGHT_HAND, FEET × 3 repetitions with quality status.',
  },
  {
    area: 'Consent Lifecycle, Export & Purge',
    status: 'IMPLEMENTED',
    provenance: 'IN-MEMORY',
    notes: 'Grant, revoke, GDPR JSON export, purge, and structured audit trail (resets on restart).',
  },
  {
    area: '1D-CNN / EEGNet Comparison',
    status: 'ILLUSTRATIVE',
    provenance: 'REFERENCE JSON',
    notes: 'Static comparative figures in neural_benchmark_report.json; no live PyTorch/TF training.',
  },
  {
    area: 'Scoped AI Assistant Bridge',
    status: 'EXPERIMENTAL',
    provenance: 'DISABLED BY DEFAULT',
    notes: 'Sandboxed plan preview stub; zero raw EEG waveform egress.',
  },
  {
    area: 'Physical Hardware Drivers (OpenBCI / LSL)',
    status: 'PROPOSED',
    provenance: 'FUTURE WORK',
    notes: 'Requires real device SDK integration and IRB-approved validation.',
  },
  {
    area: 'Unrestricted Thought-to-Text Decoding',
    status: 'PROPOSED',
    provenance: 'OUT OF SCOPE',
    notes: 'NeuroKey does not decode arbitrary inner speech or private thoughts.',
  },
  {
    area: 'Persistent Database & OAuth / RBAC',
    status: 'PROPOSED',
    provenance: 'FUTURE WORK',
    notes: 'Encrypted database storage and authenticated multi-user access are not yet implemented.',
  },
] as const;

export const REFERENCE_BENCHMARKS = [
  {
    name: 'Random Forest (Welch PSD)',
    type: 'Classical Ensemble (Trained model.pkl)',
    features: '32 relative bandpower features',
    syntheticActual: 100.0,
    referenceAccuracy: 98.5,
    latencyMs: 2.4,
    params: '48,200',
    status: 'IMPLEMENTED' as const,
  },
  {
    name: 'Linear SVM (Welch PSD)',
    type: 'Max-Margin Linear Classifier',
    features: '32 relative bandpower features',
    syntheticActual: 100.0,
    referenceAccuracy: 96.2,
    latencyMs: 1.1,
    params: '132',
    status: 'IMPLEMENTED' as const,
  },
  {
    name: '1D-CNN / EEGNet',
    type: 'Reference Deep Neural Architecture',
    features: 'Raw window [8 × 250 samples]',
    syntheticActual: null,
    referenceAccuracy: 94.1,
    latencyMs: 14.8,
    params: '18,450',
    status: 'ILLUSTRATIVE' as const,
  },
];

export const ASSISTIVE_PHRASES = [
  { id: 'p1', category: 'Needs', text: 'I would like water, please.', intentHint: 'LEFT_HAND' },
  { id: 'p2', category: 'Comfort', text: 'Please adjust the lighting.', intentHint: 'RIGHT_HAND' },
  { id: 'p3', category: 'Control', text: 'Pause the current session.', intentHint: 'REST' },
  { id: 'p4', category: 'Response', text: 'Yes, that matches my intent.', intentHint: 'LEFT_HAND' },
  { id: 'p5', category: 'Response', text: 'No, please clear the draft.', intentHint: 'RIGHT_HAND' },
  { id: 'p6', category: 'Alert', text: 'Request caregiver assistance.', intentHint: 'FEET', consequential: true },
];

export const RESEARCH_DOCUMENTS = [
  {
    id: 'dataset-card',
    title: 'Dataset Card: NK-SYNTH-MI-8CH',
    category: 'Data Provenance',
    path: 'docs/dataset-card.md',
    summary:
      'Documents the 8-channel 10-20 synthetic motor-imagery dataset (250 Hz), ERD generation dynamics, ocular blink artifacts, and participant-grouped splits.',
  },
  {
    id: 'model-card',
    title: 'Model Card: v1.0.0-rf-baseline',
    category: 'Model Governance',
    path: 'docs/model-card.md',
    summary:
      'Random Forest baseline architecture, 32 Welch PSD features, intended task-bounded use, abstention thresholds, and failure modes.',
  },
  {
    id: 'threat-model',
    title: 'Threat Model & Security Posture',
    category: 'Security & Privacy',
    path: 'docs/threat-model.md',
    summary:
      'Asset classification, zero raw EEG egress, autonomous action mitigation via 2FA allowlist, and revocable consent watchdog.',
  },
  {
    id: 'pilot-protocol',
    title: 'Controlled Pilot Protocol',
    category: 'Ethics & Evaluation',
    path: 'docs/pilot-protocol.md',
    summary:
      'Pre-flight checklist and voluntary participant briefing framework. Human trials require independent IRB ethical approval.',
  },
  {
    id: 'capability-status',
    title: 'Verified Capability Status',
    category: 'Audit',
    path: 'docs/NEUROKEY_CAPABILITY_STATUS.md',
    summary:
      'Line-by-line truthfulness matrix distinguishing implemented, simulated, illustrative, experimental, and proposed features.',
  },
  {
    id: 'privacy-ux',
    title: 'Privacy & Consent UX Spec',
    category: 'Governance',
    path: 'docs/NEUROKEY_PRIVACY_AND_CONSENT_UX.md',
    summary:
      'Explicit opt-in flows, persistent recording indicator, one-click revocation, GDPR JSON export, and irreversible data purge.',
  },
];

/** Deterministic client-side synthetic frame generator used only when backend is unreachable */
export function generateClientSimulatedSample(
  t: number,
  intent: MotorIntent,
  artifactsEnabled: boolean,
): Record<EEGChannel, number[]> {
  const sampleCount = 50;
  const out = {} as Record<EEGChannel, number[]>;
  EEG_CHANNELS.forEach((ch, idx) => {
    const arr: number[] = [];
    for (let i = 0; i < sampleCount; i++) {
      const time = t + i / 250;
      const alphaAmp = ['O1', 'O2', 'P3', 'P4'].includes(ch) ? 18 : 5;
      let muAmp = 12;
      if (intent === 'LEFT_HAND' && ch === 'C4') muAmp *= 0.25;
      if (intent === 'RIGHT_HAND' && ch === 'C3') muAmp *= 0.25;
      if (intent === 'FEET' && (ch === 'C3' || ch === 'C4')) muAmp *= 0.4;
      const thetaAmp = ['F3', 'F4'].includes(ch) ? 8 : 3;
      const alpha = alphaAmp * Math.sin(2 * Math.PI * 10 * time + idx * 0.6);
      const beta = muAmp * Math.sin(2 * Math.PI * 18 * time + idx * 0.9);
      const theta = thetaAmp * Math.sin(2 * Math.PI * 5.5 * time);
      const noise = Math.sin(time * 97 + idx * 3.1) * 3.2 + Math.cos(time * 163 + idx * 1.7) * 2.1;
      let blink = 0;
      if (artifactsEnabled && (ch === 'F3' || ch === 'F4')) {
        const phase = time % 4.0;
        if (phase < 0.25) {
          blink = 65 * Math.exp(-Math.pow((phase - 0.1) / 0.045, 2));
        }
      }
      arr.push(Number(Math.max(-180, Math.min(180, alpha + beta + theta + noise + blink)).toFixed(2)));
    }
    out[ch] = arr;
  });
  return out;
}
