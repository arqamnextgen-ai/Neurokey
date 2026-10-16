import React from 'react';
import { ArrowRight, BookOpen, ShieldAlert, Cpu, Sparkles, Terminal } from 'lucide-react';
import { NavTab } from './HeaderNav';

interface HeroSectionProps {
  onNavigate: (tab: NavTab) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <div className="relative pt-20 pb-24 lg:pt-28 lg:pb-32 overflow-hidden">
      {/* Centered Editorial Composition */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Research Badge with Quantum Azure Accent */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full silk-border bg-white/80 backdrop-blur-md mb-8 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#0284c7] animate-pulse" />
          <span className="text-xs font-mono-telemetry text-[#0f172a]/80 uppercase tracking-widest font-semibold">
            BCI Research Infrastructure &bull; Phase 1–20 Complete
          </span>
          <span className="text-[10px] bg-[#8b0000]/10 text-[#8b0000] px-2 py-0.5 rounded font-bold font-mono">
            SIMULATION
          </span>
        </div>

        {/* Bodoni Moda Editorial Headline */}
        <h1 className="font-serif-headline text-4xl sm:text-6xl lg:text-7xl font-normal text-[#0f172a] tracking-tight leading-[1.08] mb-6">
          Deterministic Neural Interfaces, <br />
          <span className="italic font-light text-[#8b0000]">Bounded by Rigorous Ethics.</span>
        </h1>

        {/* Tenor Sans Body Copy */}
        <p className="font-sans text-lg sm:text-xl text-[#0f172a]/75 max-w-2xl mx-auto font-light leading-relaxed mb-10">
          A high-throughput platform investigating safe, consent-driven interaction between electrophysiological signals and digital software. Grounded in empirical signal processing, verifiable uncertainty, and human-in-the-loop authorization.
        </p>

        {/* Clear Dual Action Buttons: Get API Access and Read the Documentation */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-14">
          <button
            onClick={() => onNavigate('live_session')}
            className="action-btn-standard px-6 h-11 text-sm bg-[#8b0000] hover:bg-[#700000] text-white shadow-sm gap-2 font-medium group"
          >
            <span>Launch Live Simulation</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            onClick={() => onNavigate('integrations')}
            className="action-btn-standard px-6 h-11 text-sm silk-border bg-white hover:bg-[#0f172a]/5 text-[#0f172a] shadow-2xs gap-2 font-mono-telemetry"
          >
            <Terminal className="w-4 h-4 text-[#0284c7]" />
            <span>Get API Access</span>
          </button>

          <button
            onClick={() => onNavigate('documentation')}
            className="action-btn-standard px-5 h-11 text-sm silk-border bg-white/70 hover:bg-white text-[#0f172a]/80 gap-2"
          >
            <BookOpen className="w-4 h-4 text-[#0f172a]/60" />
            <span>Read Documentation</span>
          </button>
        </div>

        {/* Scientific Integrity Disclaimer Bar */}
        <div className="p-4 rounded-xl silk-border bg-white/60 backdrop-blur-sm text-left max-w-3xl mx-auto shadow-2xs">
          <div className="flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-[#8b0000]/10 text-[#8b0000] shrink-0 mt-0.5">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider font-mono-telemetry text-[#0f172a] font-semibold mb-1">
                Scientific Honesty & Non-Negotiable Boundaries
              </h4>
              <p className="text-xs text-[#0f172a]/70 leading-normal">
                NeuroKey is an exploratory BCI research platform, <strong>not an unrestricted mind-reading system</strong>. Surface EEG records aggregate microvolt potentials, not private verbal thoughts. All motor-imagery labels (Left/Right Hand, Feet, Rest) represent bounded classification tasks. Uncertain predictions abstain automatically.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
