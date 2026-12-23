import React from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import {
  PIPELINE_STAGES,
  VERIFIED_CAPABILITIES,
  type PublicRoute,
  type RoutePath,
} from '../../data/neurokeyData';
import { StatusBadge, type BadgeKind } from '../ui/StatusBadge';
import { NeuralPathway3D } from '../ui/NeuralPathway3D';

interface PageMeta {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageCaption: string;
  badge: BadgeKind;
  sections: { heading: string; body: string; bullets?: string[] }[];
  ctaLabel: string;
  ctaPath: RoutePath;
}

const PAGE_CONTENT: Record<Exclude<PublicRoute, '/'>, PageMeta> = {
  '/about': {
    eyebrow: 'About ASTROPIC',
    title: 'Human-centred neurotechnology, grounded in scientific restraint.',
    lead: 'ASTROPIC NeuroKey investigates how non-invasive neural signal analysis and accessible software engineering can work together without hype or opaque automation.',
    image: '/images/hci-assistive-workspace.svg',
    imageCaption: 'Illustrative studio view — human-centred research environment.',
    badge: 'IMPLEMENTED',
    sections: [
      {
        heading: 'Our Research Ethos',
        body: 'Neurotechnology demands higher standards than ordinary software. Every claim must be traceable to verified code, datasets, and reproducible evaluations.',
        bullets: [
          'Distinguish simulated signals from physical hardware capture at all times.',
          'Expose uncertainty and abstention rather than forcing confident guesses.',
          'Treat neural data as high-sensitivity data requiring revocable consent.',
        ],
      },
      {
        heading: 'Multidisciplinary Scope',
        body: 'NeuroKey combines biomedical signal processing, machine learning evaluation, human–computer interaction, assistive accessibility design, and privacy engineering inside one inspectable monorepo.',
      },
    ],
    ctaLabel: 'Explore NeuroKey Application',
    ctaPath: '/app',
  },
  '/neurokey': {
    eyebrow: 'Product Introduction',
    title: 'ASTROPIC NeuroKey: Task-bounded BCI research platform.',
    lead: 'An end-to-end 8-channel 10–20 EEG software architecture spanning deterministic signal simulation, spectral preprocessing, uncertainty-aware classification, and human-approved assistive actions.',
    image: '/images/hero-bci-lab.png',
    imageCaption: 'Illustrative laboratory architecture render.',
    badge: 'SIMULATED',
    sections: [
      {
        heading: 'What Is Implemented Today',
        body: 'The current repository ships a FastAPI telemetry gateway, WebSocket streaming (5 Hz), SciPy Butterworth + notch filtering, Welch PSD bandpower extraction, a scikit-learn Random Forest baseline trained on synthetic data, and an accessible React research interface.',
      },
      {
        heading: 'What NeuroKey Explicitly Does Not Do',
        body: 'NeuroKey is not a certified medical device, does not diagnose neurological conditions, and does not decode unrestricted inner speech or private thoughts. Physical EEG hardware drivers remain extension points behind BaseEEGAdapter.',
      },
    ],
    ctaLabel: 'Open Signal Laboratory',
    ctaPath: '/app/signal-lab',
  },
  '/technology': {
    eyebrow: 'Technology Architecture',
    title: 'Seven-stage signal-to-interaction pipeline.',
    lead: 'Every stage separates verified implementation from future proposed extensions, enabling safe iteration from simulation to future hardware validation.',
    image: '/images/neural-signal-abstract.svg',
    imageCaption: 'Abstract mathematical oscillation texture — not a brain scan.',
    badge: 'IMPLEMENTED',
    sections: PIPELINE_STAGES.map((s) => ({
      heading: `${s.order} · ${s.title} (${s.status})`,
      body: `${s.detail} Source module: ${s.modulePath}.`,
    })),
    ctaLabel: 'Inspect Model Workspace',
    ctaPath: '/app/models',
  },
  '/research': {
    eyebrow: 'Research & Methodology',
    title: 'Transparent evidence and synthetic dataset disclosure.',
    lead: 'We document exactly what our baselines are trained on and why synthetic accuracy metrics cannot be equated with clinical or real-world human performance.',
    image: '/images/eeg-research-setup.png',
    imageCaption: 'Illustrative non-invasive 10–20 headset setup.',
    badge: 'SIMULATED',
    sections: [
      {
        heading: 'Dataset: NK-SYNTH-MI-8CH',
        body: 'Generated deterministically by MockSignalAdapter (6 synthetic participants × 30 trials × 4 classes = 720 trials at 250 Hz). Includes simulated contralateral mu attenuation for motor imagery and periodic frontal ocular blink artifacts.',
      },
      {
        heading: 'Validation Caveat',
        body: 'In services/inference/model_artifacts/benchmark_report.json, GroupKFold(n_splits=5) yields 100% balanced accuracy on the synthetic dataset because simulated ERD classes are cleanly separable. Real human EEG exhibits severe noise, drift, and cross-subject variability.',
      },
    ],
    ctaLabel: 'Open Research Library',
    ctaPath: '/app/library',
  },
  '/brain-computer-interface': {
    eyebrow: 'Brain–Computer Interface',
    title: 'Non-invasive 10–20 EEG interaction workflows.',
    lead: 'Motor-imagery BCIs detect task-bounded modulations in sensorimotor rhythms (mu/beta bands over C3 and C4) without surgical implantation.',
    image: '/images/eeg-research-setup.png',
    imageCaption: 'Illustrative non-invasive sensor montage.',
    badge: 'IMPLEMENTED',
    sections: [
      {
        heading: 'Why Motor Imagery?',
        body: 'Imagining left-hand, right-hand, or foot movement induces measurable Event-Related Desynchronization (ERD) over contralateral sensorimotor cortex. NeuroKey models this paradigm using REST, LEFT_HAND, RIGHT_HAND, and FEET labels.',
      },
      {
        heading: 'Hardware Abstraction',
        body: 'The abstract BaseEEGAdapter interface decouples signal acquisition from DSP and UI layers so physical devices (e.g. OpenBCI, LSL streams) can be added later without redesigning the safety engine.',
      },
    ],
    ctaLabel: 'Try 12-Trial Calibration',
    ctaPath: '/app/calibration',
  },
  '/neural-signals': {
    eyebrow: 'Neural Signals & DSP',
    title: 'Real-time filtering, spectral estimation, and quality gating.',
    lead: 'Raw simulated voltage traces are processed through a reproducible SciPy pipeline before any classifier sees a feature vector.',
    image: '/images/neural-signal-abstract.svg',
    imageCaption: 'Abstract spectral contour visualization.',
    badge: 'IMPLEMENTED',
    sections: [
      {
        heading: 'Preprocessing Stack (v1.2.0-butterworth-welch)',
        body: 'Each 250 Hz chunk passes through an IIR 50 Hz mains notch filter (Q=30) followed by a zero-phase 4th-order Butterworth bandpass filter (0.5–40.0 Hz).',
        bullets: [
          'Delta (0.5–4.0 Hz): slow drifts & large ocular artifacts',
          'Theta (4.0–8.0 Hz): frontal rhythm proxy',
          'Alpha / Mu (8.0–13.0 Hz): occipital & sensorimotor ERD band',
          'Beta (13.0–30.0 Hz): motor planning & EMG sensitivity',
        ],
      },
      {
        heading: 'Quality Monitoring',
        body: 'Channel impedance (kΩ), SNR (dB), clipping (±240 µV), and simulated packet dropouts are monitored per frame. Any channel marked POOR triggers automatic abstention.',
      },
    ],
    ctaLabel: 'Launch Signal Laboratory',
    ctaPath: '/app/signal-lab',
  },
  '/thought-to-text': {
    eyebrow: 'Thought-to-Text Research',
    title: 'Assisted phrase selection—not unrestricted mind reading.',
    lead: 'NeuroKey explores how task-bounded intent tokens can assist human communication when paired with visible uncertainty, editable drafts, and human approval.',
    image: '/images/hci-assistive-workspace.svg',
    imageCaption: 'Illustrative assistive communication environment.',
    badge: 'EXPERIMENTAL',
    sections: [
      {
        heading: 'Current Capability vs Long-Term Research',
        body: 'Today, NeuroKey maps 4 motor-imagery classes to allowlisted navigation and assistive phrase selection (SafeActionEngine). It does not transcribe unconstrained inner speech.',
      },
      {
        heading: 'Human Agency & Error Recovery',
        body: 'Every decoded intent is treated as a suggestion. Users can edit text buffers, reject uncertain predictions, and must explicitly confirm consequential alerts such as caregiver notifications.',
      },
    ],
    ctaLabel: 'Open Interaction Workspace',
    ctaPath: '/app/workspace',
  },
  '/assistive-technology': {
    eyebrow: 'Assistive Technology',
    title: 'Designing calm, dignified communication tools.',
    lead: 'Assistive systems must reduce cognitive load, tolerate imperfect signals, and preserve user autonomy during every interaction.',
    image: '/images/hci-assistive-workspace.svg',
    imageCaption: 'Illustrative calm HCI workspace.',
    badge: 'IMPLEMENTED',
    sections: [
      {
        heading: 'Safety-Gated Action Classes',
        body: 'Low-risk actions (NAVIGATE_NEXT, NAVIGATE_PREV, SELECT_PHRASE) execute seamlessly; consequential actions (SEND_BROADCAST_ALERT, PURGE_STORED_DATA) are permanently blocked from autonomous execution until confirmed by a human.',
      },
      {
        heading: 'Speech Synthesis Preview',
        body: 'The workspace pairs phrase buffers with local Web Speech synthesis preview where supported by the user’s browser, keeping raw telemetry strictly on-device.',
      },
    ],
    ctaLabel: 'Open Assistive Workspace',
    ctaPath: '/app/workspace',
  },
  '/accessibility': {
    eyebrow: 'Accessibility Standards',
    title: 'Never rely on colour alone to communicate state.',
    lead: 'Built for high legibility, keyboard focus visibility, reduced-motion control, and clear non-colour signal quality indicators.',
    image: '/images/eeg-research-setup.png',
    imageCaption: 'Illustrative clean research interface ethos.',
    badge: 'IMPLEMENTED',
    sections: [
      {
        heading: 'Implemented Accessibility Controls',
        body: 'Every quality and safety badge pairs colour with an icon and explicit uppercase text label (GOOD, FAIR, POOR, SIMULATED, ABSTAIN / UNCERTAIN).',
        bullets: [
          'System prefers-reduced-motion support plus manual Motion toggle in header.',
          '2D Schematic fallback alongside the interactive 3D Neural Pathway canvas.',
          'Tabular monospace numerals (IBM Plex Mono) to prevent live-telemetry jitter.',
          'High-contrast Clinical White (#F7F8F7) and Neural Midnight (#101B2D) surfaces.',
        ],
      },
    ],
    ctaLabel: 'Open Privacy & Accessibility App',
    ctaPath: '/app/privacy',
  },
  '/privacy': {
    eyebrow: 'Privacy & Consent',
    title: 'Neural data deserves explicit, revocable human control.',
    lead: 'NeuroKey enforces zero raw waveform egress, local in-memory processing, opt-in consent purposes, GDPR-portable export, and one-click purge.',
    image: '/images/neural-signal-abstract.svg',
    imageCaption: 'Abstract signal-flow texture.',
    badge: 'IMPLEMENTED',
    sections: [
      {
        heading: 'Revocable Consent Architecture',
        body: 'ConsentManager records granular purposes (RESEARCH_SIMULATION, LOCAL_SIGNAL_PROCESSING, MODEL_INFERENCE, ASSISTIVE_COMMUNICATION). Raw recording storage is disabled by default.',
      },
      {
        heading: 'Current Storage Limitation',
        body: 'In the current prototype, consent records and audit entries live in Python process memory and reset when the backend restarts. Persistent encrypted storage and OAuth/RBAC are tracked on the roadmap.',
      },
    ],
    ctaLabel: 'Manage Consent Controls',
    ctaPath: '/app/privacy',
  },
  '/roadmap': {
    eyebrow: 'Technology Roadmap',
    title: 'From verified simulation to responsible hardware validation.',
    lead: 'A phased progression separating what runs today from experimental modules and future proposed work.',
    image: '/images/hero-bci-lab.png',
    imageCaption: 'Illustrative neurotechnology laboratory render.',
    badge: 'PROPOSED',
    sections: [
      {
        heading: 'Phase A — Verified Today (Simulation Foundation)',
        body: '8-channel MockSignalAdapter, SciPy filtering & Welch PSD, scikit-learn Random Forest baseline, Shannon entropy abstention, SafeActionEngine, and full React research UI.',
      },
      {
        heading: 'Phase B — Experimental Extensions',
        body: 'Scoped AI Assistant Bridge (disabled by default) and comparative benchmark documentation.',
      },
      {
        heading: 'Phase C — Proposed Future Work',
        body: 'Physical EEG hardware adapters (OpenBCI / Lab Streaming Layer), persistent encrypted database, multi-user authentication/RBAC, real neural network training pipelines, and IRB-approved human pilot studies.',
      },
    ],
    ctaLabel: 'View Capability Matrix',
    ctaPath: '/research',
  },
  '/contact': {
    eyebrow: 'Research Collaboration',
    title: 'Connect with the ASTROPIC NeuroKey research initiative.',
    lead: 'For open-source collaboration, signal-processing contributions, accessibility reviews, or responsible disclosure discussions.',
    image: '/images/hci-assistive-workspace.svg',
    imageCaption: 'Illustrative workspace.',
    badge: 'IMPLEMENTED',
    sections: [
      {
        heading: 'Repository & Technical Documentation',
        body: 'Source code, automated tests, model cards, dataset cards, and threat models are maintained in the Neurokey GitHub repository: https://github.com/arqamnextgen-ai/Neurokey.',
      },
      {
        heading: 'Important Notice',
        body: 'Do not submit real patient health information or clinical EEG files to issue trackers. NeuroKey is a research and assistive-interaction engineering project.',
      },
    ],
    ctaLabel: 'Launch ASTROPIC NeuroKey App',
    ctaPath: '/app',
  },
};

interface ResearchPagesProps {
  route: Exclude<PublicRoute, '/'>;
  onNavigate: (path: RoutePath) => void;
  reducedMotion: boolean;
}

export const ResearchPages: React.FC<ResearchPagesProps> = ({
  route,
  onNavigate,
  reducedMotion,
}) => {
  const page = PAGE_CONTENT[route];

  return (
    <div className="bg-[#F7F8F7] text-[#101B2D]">
      {/* Dark Banner Header */}
      <section className="relative bg-[#101B2D] text-[#F7F8F7] overflow-hidden border-b border-[#D8E0E5]/15">
        <img
          src={page.image}
          alt={page.imageCaption}
          className="absolute inset-0 h-full w-full object-cover opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101B2D] via-[#101B2D]/90 to-[#101B2D]/70" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#69B9C8]">
              {page.eyebrow}
            </span>
            <StatusBadge kind={page.badge} dark />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight">
            {page.title}
          </h1>
          <p className="font-editorial text-base sm:text-lg text-[#D8E0E5]/90 max-w-3xl leading-relaxed">
            {page.lead}
          </p>
          <p className="font-mono-tech text-[10px] text-[#D8E0E5]/55 pt-2">{page.imageCaption}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {route === '/technology' && (
          <NeuralPathway3D reducedMotion={reducedMotion} height={360} />
        )}

        <div className="grid gap-6">
          {page.sections.map((sec) => (
            <article
              key={sec.heading}
              className="rounded-xl border border-[#D8E0E5] bg-white p-6 sm:p-8 space-y-3"
            >
              <h2 className="font-editorial text-2xl font-medium text-[#101B2D]">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#303A46] leading-relaxed">{sec.body}</p>
              {sec.bullets && (
                <ul className="space-y-2 pt-2">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#303A46]">
                      <CheckCircle2 className="h-4 w-4 text-[#3C9B91] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {/* Full Verified Capability Audit Table on /research and /roadmap */}
        {(route === '/research' || route === '/roadmap') && (
          <div className="rounded-xl border border-[#D8E0E5] bg-white overflow-hidden">
            <div className="border-b border-[#D8E0E5] px-6 py-4 flex items-center justify-between gap-2 bg-[#F7F8F7]">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#3C9B91]" />
                <h2 className="font-display text-base font-semibold text-[#101B2D]">
                  Verified Capability Matrix
                </h2>
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
                Repo Audit · Dec 2026
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#D8E0E5] bg-[#F7F8F7]/60 font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
                  <tr>
                    <th className="px-5 py-3">Capability</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Provenance</th>
                    <th className="px-5 py-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8E0E5]">
                  {VERIFIED_CAPABILITIES.map((row) => (
                    <tr key={row.area} className="hover:bg-[#F7F8F7]/70">
                      <td className="px-5 py-3 font-medium text-[#101B2D]">{row.area}</td>
                      <td className="px-5 py-3">
                        <StatusBadge
                          kind={
                            row.status === 'IMPLEMENTED'
                              ? 'IMPLEMENTED'
                              : row.status === 'ILLUSTRATIVE'
                                ? 'ILLUSTRATIVE'
                                : row.status === 'EXPERIMENTAL'
                                  ? 'EXPERIMENTAL'
                                  : 'PROPOSED'
                          }
                        />
                      </td>
                      <td className="px-5 py-3 font-mono-tech text-[11px] text-[#303A46]">
                        {row.provenance}
                      </td>
                      <td className="px-5 py-3 text-[#303A46]">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Notice & CTA */}
        <div className="rounded-xl border border-[#D4A45F]/45 bg-[#D4A45F]/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5 text-xs text-[#5E4115]">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#D4A45F]" />
            <span>
              All active waveforms in ASTROPIC NeuroKey are simulated via{' '}
              <span className="font-mono-tech">MockSignalAdapter</span>. No clinical or medical claims are made.
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(page.ctaPath)}
            className="inline-flex items-center gap-2 rounded-md bg-[#101B2D] px-4 py-2 text-xs font-medium text-[#F7F8F7] hover:bg-[#3C9B91] transition-colors shrink-0"
          >
            {page.ctaLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
