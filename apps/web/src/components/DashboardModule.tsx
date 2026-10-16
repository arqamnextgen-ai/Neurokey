import React from 'react';
import { Activity, ShieldCheck, Cpu, ArrowUpRight, CheckCircle2, AlertTriangle, Play, Sparkles } from 'lucide-react';
import { NavTab } from './HeaderNav';

interface DashboardModuleProps {
  onNavigate: (tab: NavTab) => void;
  isStreaming: boolean;
  currentIntent: string;
}

export const DashboardModule: React.FC<DashboardModuleProps> = ({ onNavigate, isStreaming, currentIntent }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">BCI Research & Telemetry Dashboard</h2>
            <span className="text-[10px] font-mono-telemetry bg-emerald-500/10 text-emerald-800 px-2 py-0.5 rounded font-semibold">
              GATE A &bull; DEMO READY
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            High-level overview of electrophysiological streaming state, electrode impedances, and classification health.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('live_session')}
            className="action-btn-standard px-4 bg-[#8b0000] hover:bg-[#700000] text-white text-xs gap-1.5 font-medium shadow-xs"
          >
            <span>Launch Live Scope</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl silk-border p-4 shadow-2xs">
          <span className="text-[10px] font-mono-telemetry uppercase text-[#0f172a]/50 block mb-1">Source Pipeline</span>
          <div className="flex items-center justify-between">
            <span className="font-serif-headline text-lg font-bold text-[#8b0000]">SIMULATION</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <span className="text-[11px] font-mono-telemetry text-[#0f172a]/60 mt-1 block">8 Channels &bull; 250 Hz</span>
        </div>

        <div className="bg-white rounded-xl silk-border p-4 shadow-2xs">
          <span className="text-[10px] font-mono-telemetry uppercase text-[#0f172a]/50 block mb-1">Mean Impedance</span>
          <div className="flex items-center justify-between">
            <span className="font-serif-headline text-lg font-bold text-[#0f172a]">3.8 k&Omega;</span>
            <span className="text-[10px] font-mono-telemetry bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded">GOOD</span>
          </div>
          <span className="text-[11px] font-mono-telemetry text-[#0f172a]/60 mt-1 block">8/8 Leads Passing</span>
        </div>

        <div className="bg-white rounded-xl silk-border p-4 shadow-2xs">
          <span className="text-[10px] font-mono-telemetry uppercase text-[#0f172a]/50 block mb-1">Active Model</span>
          <div className="flex items-center justify-between">
            <span className="font-serif-headline text-lg font-bold text-[#0284c7]">v1.0.0-rf</span>
            <span className="text-[10px] font-mono-telemetry bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded">GroupKFold</span>
          </div>
          <span className="text-[11px] font-mono-telemetry text-[#0f172a]/60 mt-1 block">Latency: 2.4 ms</span>
        </div>

        <div className="bg-white rounded-xl silk-border p-4 shadow-2xs">
          <span className="text-[10px] font-mono-telemetry uppercase text-[#0f172a]/50 block mb-1">Safety Invariant</span>
          <div className="flex items-center justify-between">
            <span className="font-serif-headline text-lg font-bold text-emerald-700">ENFORCED</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-[11px] font-mono-telemetry text-[#0f172a]/60 mt-1 block">Abstention &ge; 65%</span>
        </div>
      </div>

      {/* Main Action Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Quick Launch Cards (2 Columns) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
            <h3 className="font-serif-headline text-base font-semibold text-[#0f172a] mb-4 pb-3 silk-border-b">
              Research Workflows & Action Hub
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                onClick={() => onNavigate('calibration')}
                className="p-4 rounded-lg silk-border bg-[#fbfbf9] hover:bg-neutral-100 cursor-pointer transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono-telemetry text-[#8b0000] font-bold block mb-1">PHASE 14</span>
                  <h4 className="font-serif-headline text-sm font-semibold text-[#0f172a] mb-1">Guided Calibration Lab</h4>
                  <p className="text-xs text-[#0f172a]/70">12-trial motor imagery protocol to tune personal abstention weights.</p>
                </div>
                <div className="mt-4 flex items-center text-xs font-mono-telemetry text-[#8b0000] font-semibold gap-1">
                  <span>Start Calibration</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div 
                onClick={() => onNavigate('intent_decoder')}
                className="p-4 rounded-lg silk-border bg-[#fbfbf9] hover:bg-neutral-100 cursor-pointer transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono-telemetry text-[#0284c7] font-bold block mb-1">PHASE 13 & 15</span>
                  <h4 className="font-serif-headline text-sm font-semibold text-[#0f172a] mb-1">Intent Decoder & Approval</h4>
                  <p className="text-xs text-[#0f172a]/70">Live classification with entropy and human confirmation checkpoints.</p>
                </div>
                <div className="mt-4 flex items-center text-xs font-mono-telemetry text-[#0284c7] font-semibold gap-1">
                  <span>Open Decoder</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div 
                onClick={() => onNavigate('communication')}
                className="p-4 rounded-lg silk-border bg-[#fbfbf9] hover:bg-neutral-100 cursor-pointer transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono-telemetry text-emerald-700 font-bold block mb-1">PHASE 16</span>
                  <h4 className="font-serif-headline text-sm font-semibold text-[#0f172a] mb-1">Assistive Workspace</h4>
                  <p className="text-xs text-[#0f172a]/70">Intent-steered vocabulary board with speech synthesis.</p>
                </div>
                <div className="mt-4 flex items-center text-xs font-mono-telemetry text-emerald-700 font-semibold gap-1">
                  <span>Launch Workspace</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div 
                onClick={() => onNavigate('model_lab')}
                className="p-4 rounded-lg silk-border bg-[#fbfbf9] hover:bg-neutral-100 cursor-pointer transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono-telemetry text-[#0f172a]/60 font-bold block mb-1">PHASE 11 & 12</span>
                  <h4 className="font-serif-headline text-sm font-semibold text-[#0f172a] mb-1">Model Lab & Confusion Matrix</h4>
                  <p className="text-xs text-[#0f172a]/70">Empirical validation metrics and neural benchmark comparisons.</p>
                </div>
                <div className="mt-4 flex items-center text-xs font-mono-telemetry text-[#0f172a] font-semibold gap-1">
                  <span>Inspect Models</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Status Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl silk-border p-5 shadow-2xs">
            <h4 className="font-serif-headline text-sm font-semibold text-[#0f172a] mb-3 pb-2 silk-border-b">
              Electrode Montage (10-20)
            </h4>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono-telemetry">
              {['F3 (Frontal L)', 'F4 (Frontal R)', 'C3 (Sensorimotor L)', 'C4 (Sensorimotor R)', 'P3 (Parietal L)', 'P4 (Parietal R)', 'O1 (Occipital L)', 'O2 (Occipital R)'].map((lead) => (
                <div key={lead} className="p-2 rounded bg-[#fbfbf9] silk-border flex items-center justify-between">
                  <span className="text-[#0f172a]">{lead.split(' ')[0]}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
              ))}
            </div>

            <p className="text-[11px] text-[#0f172a]/50 mt-4 leading-normal font-mono-telemetry">
              Continuous DC impedance tracking maintains impedance &lt; 5.0 k&Omega; across all leads.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
