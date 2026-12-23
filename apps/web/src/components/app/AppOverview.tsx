import React, { useEffect, useState } from 'react';
import { Activity, BrainCircuit, ShieldCheck, ArrowRight, Radio, Server } from 'lucide-react';
import { API_BASE, type RoutePath } from '../../data/neurokeyData';
import { StatusBadge } from '../ui/StatusBadge';
import { NeuralPathway3D } from '../ui/NeuralPathway3D';

interface HealthPayload {
  status: string;
  model_loaded: boolean;
  model_version: string;
  health?: {
    source_type: string;
    mean_impedance_kohm: number;
    latency_ms: number;
    packets_transmitted: number;
    dropped_packets: number;
  };
}

interface AppOverviewProps {
  onNavigate: (path: RoutePath) => void;
  reducedMotion: boolean;
  isStreaming: boolean;
  backendOnline: boolean;
}

export const AppOverview: React.FC<AppOverviewProps> = ({
  onNavigate,
  reducedMotion,
  isStreaming,
  backendOnline,
}) => {
  const [health, setHealth] = useState<HealthPayload | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/health`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (active && d) setHealth(d);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      {/* Banner Header */}
      <div className="relative overflow-hidden rounded-xl bg-[#101B2D] text-[#F7F8F7] border border-[#D8E0E5]/15 p-6 sm:p-8">
        <img
          src="/images/neural-signal-abstract.svg"
          alt="Abstract scientific signal texture"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#69B9C8]">
                ASTROPIC NeuroKey · System Overview
              </span>
              <StatusBadge kind="SIMULATED" label="SIMULATED ADAPTER" dark />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-medium">
              Bridging Human Intent and Digital Interaction
            </h1>
            <p className="text-sm text-[#D8E0E5]/85 max-w-2xl">
              Live status of the verified simulation pipeline, preprocessing gateway, baseline ML
              artifact, and revocable consent layer. No physical EEG headset is connected.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/app/signal-lab')}
            className="inline-flex items-center gap-2 rounded-md bg-[#3C9B91] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#32857C] transition-colors shrink-0"
          >
            <Activity className="w-4 h-4" />
            Open Signal Lab
          </button>
        </div>
      </div>

      {/* Verified KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#D8E0E5] bg-white p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
              Gateway Status
            </span>
            <Server className="w-4 h-4 text-[#3C9B91]" />
          </div>
          <div className="font-mono-tech text-xl font-semibold text-[#101B2D]">
            {backendOnline ? 'ONLINE' : 'CLIENT SIM'}
          </div>
          <div className="text-xs text-[#303A46]">
            {backendOnline ? 'FastAPI @ localhost:8000' : 'Using deterministic browser fallback'}
          </div>
        </div>

        <div className="rounded-xl border border-[#D8E0E5] bg-white p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
              Input Source
            </span>
            <Radio className="w-4 h-4 text-[#D4A45F]" />
          </div>
          <div className="font-mono-tech text-xl font-semibold text-[#101B2D]">
            {health?.health?.source_type ?? 'SIMULATION'}
          </div>
          <div className="text-xs text-[#303A46]">
            {isStreaming ? '8-Ch 10–20 @ 250 Hz active' : 'Acquisition stream paused'}
          </div>
        </div>

        <div className="rounded-xl border border-[#D8E0E5] bg-white p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
              Active Classifier
            </span>
            <BrainCircuit className="w-4 h-4 text-[#8277B5]" />
          </div>
          <div className="font-mono-tech text-lg font-semibold text-[#101B2D] truncate">
            {health?.model_version ?? 'v1.0.0-rf-baseline'}
          </div>
          <div className="text-xs text-[#303A46]">
            Random Forest (synthetic data only)
          </div>
        </div>

        <div className="rounded-xl border border-[#D8E0E5] bg-white p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
              Privacy Posture
            </span>
            <ShieldCheck className="w-4 h-4 text-[#3C9B91]" />
          </div>
          <div className="font-mono-tech text-xl font-semibold text-[#101B2D]">
            LOCAL ONLY
          </div>
          <div className="text-xs text-[#303A46]">
            Zero raw EEG egress · In-memory state
          </div>
        </div>
      </div>

      {/* Interactive 3D Pathway */}
      <NeuralPathway3D reducedMotion={reducedMotion} height={350} />

      {/* Workspace Quick Links */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          {
            route: '/app/signal-lab' as RoutePath,
            title: 'Signal Laboratory',
            desc: 'Live 8-channel oscilloscope, channel toggles, time-window scrubber, and fault injection.',
          },
          {
            route: '/app/workspace' as RoutePath,
            title: 'Thought-to-Text Workspace',
            desc: 'Task-bounded phrase composer with visible uncertainty, user edit/correction, and approval gate.',
          },
          {
            route: '/app/privacy' as RoutePath,
            title: 'Privacy & Consent Controls',
            desc: 'Review consent purposes, revoke access, export GDPR JSON, purge records, and inspect audit log.',
          },
        ].map((card) => (
          <button
            key={card.route}
            type="button"
            onClick={() => onNavigate(card.route)}
            className="rounded-xl border border-[#D8E0E5] bg-white p-5 text-left hover:border-[#3C9B91] transition-colors flex flex-col justify-between gap-3"
          >
            <div>
              <h2 className="font-display text-base font-semibold text-[#101B2D]">{card.title}</h2>
              <p className="text-xs text-[#303A46] mt-1 leading-relaxed">{card.desc}</p>
            </div>
            <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#3C9B91]">
              Open <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
