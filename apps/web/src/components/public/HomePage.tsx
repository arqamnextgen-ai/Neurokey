import React, { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Activity,
  Accessibility,
  Cpu,
  Lock,
  FlaskConical,
  AlertCircle,
} from 'lucide-react';
import { PIPELINE_STAGES, type RoutePath } from '../../data/neurokeyData';
import { StatusBadge } from '../ui/StatusBadge';
import { NeuralPathway3D } from '../ui/NeuralPathway3D';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
  reducedMotion: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, reducedMotion }) => {
  const [selectedStageId, setSelectedStageId] = useState(PIPELINE_STAGES[4].id);
  const selectedStage =
    PIPELINE_STAGES.find((s) => s.id === selectedStageId) ?? PIPELINE_STAGES[0];

  return (
    <div className="w-full">
      {/* 1. CINEMATIC RESEARCH HERO (Dark Neural Midnight Environment) */}
      <section className="relative bg-[#101B2D] text-[#F7F8F7] overflow-hidden border-b border-[#D8E0E5]/15">
        <img
          src="/images/hero-bci-lab.png"
          alt="Illustrative dark neuroscience and biomedical engineering research laboratory"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101B2D] via-[#101B2D]/88 to-[#101B2D]/60" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#69B9C8]">
                ASTROPIC · NeuroKey
              </span>
              <StatusBadge kind="SIMULATED" label="SIMULATION ENVIRONMENT" dark />
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-medium leading-[1.08] tracking-tight text-[#F7F8F7]">
              Bridging Human Intent and Digital Interaction.
            </h1>

            <p className="font-editorial text-lg sm:text-xl text-[#D8E0E5]/90 leading-relaxed max-w-2xl">
              Exploring new interfaces between human neural signals, intelligent computing and
              accessible digital experiences—grounded in signal transparency, visible uncertainty,
              and revocable human consent.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/app')}
                className="inline-flex items-center gap-2 rounded-md bg-[#3C9B91] px-5 py-3 text-sm font-medium text-[#F7F8F7] hover:bg-[#32857C] transition-colors"
              >
                <span>Explore NeuroKey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/research')}
                className="inline-flex items-center gap-2 rounded-md border border-[#D8E0E5]/30 bg-[#101B2D]/60 px-5 py-3 text-sm font-medium text-[#F7F8F7] hover:border-[#69B9C8] transition-colors"
              >
                <span>Discover the Research</span>
              </button>
            </div>

            {/* Key Verified System Strip */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-[#D8E0E5]/15">
              {[
                { k: 'Montage', v: '8-Ch 10–20' },
                { k: 'Sampling', v: '250 Hz' },
                { k: 'Feature Space', v: '32 Welch PSD' },
                { k: 'Input Mode', v: 'Simulated' },
              ].map((m) => (
                <div key={m.k}>
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#69B9C8]">
                    {m.k}
                  </dt>
                  <dd className="font-mono-tech text-base font-semibold text-[#F7F8F7] mt-0.5">
                    {m.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-10 font-mono-tech text-[10px] text-[#D8E0E5]/55">
            Visual note: Background laboratory image is an illustrative architectural render, not a live clinical capture.
          </p>
        </div>
      </section>

      {/* 2. SCIENTIFIC HONESTY & CAPABILITY BOUNDARY BANNER */}
      <section className="bg-[#F7F8F7] border-b border-[#D8E0E5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row md:items-center gap-3 justify-between">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 text-[#D4A45F] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#303A46]">
              <strong className="text-[#101B2D]">Scientific Integrity Notice:</strong> ASTROPIC NeuroKey is an exploratory
              research platform using deterministic <span className="font-mono-tech text-xs">MockSignalAdapter</span> data.
              It is not a certified medical device and does not decode unrestricted inner thoughts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/research')}
            className="font-mono-tech text-xs uppercase tracking-wider text-[#3C9B91] hover:underline shrink-0"
          >
            View Capability Audit →
          </button>
        </div>
      </section>

      {/* 3. PRODUCT INTRODUCTION & HCI VISION (Clinical White Editorial) */}
      <section className="bg-[#F7F8F7] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#3C9B91]">
                01 · Human–Computer Interaction Vision
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#101B2D] leading-tight">
                Responsible interfaces built around human intent, not black-box automation.
              </h2>
              <p className="text-sm sm:text-base text-[#303A46] leading-relaxed">
                Non-invasive brain–computer interfaces face real noise, inter-session drift, and
                high uncertainty. Rather than disguising statistical inference as mind reading,
                NeuroKey surfaces signal quality, Shannon entropy, and abstention states directly
                alongside every prediction.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: <Accessibility className="h-4 w-4 text-[#3C9B91]" />,
                    title: 'Assistive First',
                    desc: 'Task-bounded phrase composition, keyboard control, and human correction.',
                  },
                  {
                    icon: <ShieldCheck className="h-4 w-4 text-[#3C9B91]" />,
                    title: 'Abstention by Design',
                    desc: 'Low-confidence or poor-SNR windows automatically suppress action dispatch.',
                  },
                  {
                    icon: <Lock className="h-4 w-4 text-[#3C9B91]" />,
                    title: 'Zero Raw Egress',
                    desc: 'Bioelectric arrays stay local in memory; consent is explicit and revocable.',
                  },
                  {
                    icon: <FlaskConical className="h-4 w-4 text-[#8277B5]" />,
                    title: 'Transparent Provenance',
                    desc: 'Simulated signals, trained baselines, and proposed features are never mixed.',
                  },
                ].map((c) => (
                  <div key={c.title} className="rounded-lg border border-[#D8E0E5] bg-white p-4 space-y-1.5">
                    {c.icon}
                    <h3 className="font-display text-sm font-semibold text-[#101B2D]">{c.title}</h3>
                    <p className="text-xs text-[#303A46] leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2">
              <div className="overflow-hidden rounded-xl border border-[#D8E0E5] bg-white">
                <img
                  src="/images/eeg-research-setup.png"
                  alt="Illustrative non-invasive 10-20 EEG research headset resting on a matte stand"
                  className="w-full h-[360px] object-cover"
                />
              </div>
              <p className="font-mono-tech text-[10px] text-[#303A46]/70">
                Illustrative studio imagery of a non-invasive 10–20 research headset. Physical hardware drivers are currently proposed extensions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SIGNAL-TO-INTERACTION ARCHITECTURE */}
      <section className="bg-[#101B2D] text-[#F7F8F7] py-20 border-y border-[#D8E0E5]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#69B9C8]">
                02 · Neural Interaction Architecture
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium">
                From bioelectric signal to safe human interaction.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/technology')}
              className="font-mono-tech text-xs uppercase tracking-wider text-[#69B9C8] hover:underline"
            >
              Full Technical Architecture →
            </button>
          </div>

          {/* 7-Stage Pipeline Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
            {PIPELINE_STAGES.map((stage) => {
              const active = stage.id === selectedStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageId(stage.id)}
                  className={`rounded-lg border p-3 text-left transition-all ${
                    active
                      ? 'border-[#3C9B91] bg-[#16243A] ring-1 ring-[#3C9B91]'
                      : 'border-[#D8E0E5]/15 bg-[#0B1320]/60 hover:border-[#69B9C8]/50'
                  }`}
                >
                  <div className="font-mono-tech text-[10px] text-[#69B9C8]">{stage.order}</div>
                  <div className="font-display text-xs font-semibold text-[#F7F8F7] mt-1 leading-snug">
                    {stage.title}
                  </div>
                  <div className="text-[10px] text-[#D8E0E5]/70 mt-1 leading-tight">
                    {stage.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <div className="rounded-xl border border-[#D8E0E5]/15 bg-[#16243A]/80 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech text-xs text-[#69B9C8]">
                  Stage {selectedStage.order}
                </span>
                <h3 className="font-display text-lg font-medium text-[#F7F8F7]">
                  {selectedStage.title}
                </h3>
                <StatusBadge kind={selectedStage.status} dark />
              </div>
              <p className="text-sm text-[#D8E0E5]/85">{selectedStage.detail}</p>
            </div>
            <div className="font-mono-tech text-[11px] text-[#96DED6] bg-[#0B1320] border border-[#D8E0E5]/15 rounded-md px-3 py-2 shrink-0">
              {selectedStage.modulePath}
            </div>
          </div>

          {/* Interactive 3D Neural Pathway Canvas */}
          <NeuralPathway3D reducedMotion={reducedMotion} height={380} />
        </div>
      </section>

      {/* 5. RESEARCH PILLARS & ASSISTIVE STORYTELLING */}
      <section className="bg-[#F7F8F7] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-2 order-2 lg:order-1">
              <div className="overflow-hidden rounded-xl border border-[#D8E0E5] bg-white">
                <img
                  src="/images/hci-assistive-workspace.svg"
                  alt="Minimalist human-centred assistive computing research workspace"
                  className="w-full h-[340px] object-cover"
                />
              </div>
              <p className="font-mono-tech text-[10px] text-[#303A46]/70">
                Illustrative HCI research environment emphasising calm, high-legibility assistive interaction.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#3C9B91]">
                03 · Thought-to-Text &amp; Assistive Research
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#101B2D] leading-tight">
                Task-bounded communication—never unverified claims of mind reading.
              </h2>
              <p className="text-sm sm:text-base text-[#303A46] leading-relaxed">
                In the current release, NeuroKey evaluates 4-class motor imagery
                (<span className="font-mono-tech text-xs">REST</span>,{' '}
                <span className="font-mono-tech text-xs">LEFT_HAND</span>,{' '}
                <span className="font-mono-tech text-xs">RIGHT_HAND</span>,{' '}
                <span className="font-mono-tech text-xs">FEET</span>) mapped to an allowlisted
                assistive phrase composer. Users can inspect uncertainty, override or edit any
                output, and must explicitly confirm consequential alerts.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/app/workspace')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#101B2D] px-4 py-2.5 text-xs font-medium text-[#F7F8F7] hover:bg-[#16243A] transition-colors"
                >
                  <Cpu className="h-3.5 w-3.5 text-[#69B9C8]" />
                  Open Thought-to-Text Workspace
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/thought-to-text')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#D8E0E5] bg-white px-4 py-2.5 text-xs font-medium text-[#101B2D] hover:border-[#3C9B91] transition-colors"
                >
                  Read Research Limits
                </button>
              </div>
            </div>
          </div>

          {/* 3-Column Research Directory */}
          <div className="grid md:grid-cols-3 gap-6 pt-4">
            {[
              {
                route: '/neural-signals' as RoutePath,
                eyebrow: 'Signal Processing',
                title: 'Filtering & Spectral Features',
                desc: 'Explore 50 Hz notch attenuation, 4th-order Butterworth bandpass filtering (0.5–40 Hz), and Welch PSD relative bandpower.',
                badge: 'IMPLEMENTED' as const,
              },
              {
                route: '/privacy' as RoutePath,
                eyebrow: 'Responsible Neurotech',
                title: 'Privacy & Consent Lifecycle',
                desc: 'Granular opt-in purposes, persistent recording indicator, one-click revocation, GDPR export, and zero raw waveform egress.',
                badge: 'IMPLEMENTED' as const,
              },
              {
                route: '/roadmap' as RoutePath,
                eyebrow: 'Future Direction',
                title: 'Hardware & IRB Roadmap',
                desc: 'Planned adapter integrations for OpenBCI / LSL streams, persistent encrypted storage, and IRB-governed human pilot studies.',
                badge: 'PROPOSED' as const,
              },
            ].map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="group rounded-xl border border-[#D8E0E5] bg-white p-6 text-left hover:border-[#3C9B91] transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#3C9B91]">
                      {item.eyebrow}
                    </span>
                    <StatusBadge kind={item.badge} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#101B2D] group-hover:text-[#3C9B91] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#303A46] leading-relaxed">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#101B2D] group-hover:text-[#3C9B91]">
                  Read More <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ASTROPIC CTA BAND WITH SUBTLE SCIENTIFIC TEXTURE */}
      <section className="relative bg-[#101B2D] text-[#F7F8F7] overflow-hidden border-t border-[#D8E0E5]/15">
        <img
          src="/images/neural-signal-abstract.svg"
          alt="Abstract minimal layered oscillation lines representing signal-processing research"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 text-center space-y-5">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#69B9C8]">
            ASTROPIC Research Ecosystem
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium">
            Inspect the live 8-channel simulated signal pipeline.
          </h2>
          <p className="font-editorial text-base text-[#D8E0E5]/85 max-w-2xl mx-auto">
            Launch the Signal Laboratory, Model Workspace, Calibration Protocol, and Privacy Controls
            running directly against the FastAPI backend.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/app/signal-lab')}
              className="inline-flex items-center gap-2 rounded-md bg-[#3C9B91] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#32857C] transition-colors"
            >
              <Activity className="h-4 w-4" />
              Launch Signal Laboratory
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 rounded-md border border-[#D8E0E5]/30 px-5 py-2.5 text-sm font-medium text-[#F7F8F7] hover:border-[#69B9C8] transition-colors"
            >
              Research Collaboration
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
