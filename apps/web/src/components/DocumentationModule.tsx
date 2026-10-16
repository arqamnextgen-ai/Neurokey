import React, { useState } from 'react';
import { BookOpen, ShieldAlert, FileText, Cpu, AlertTriangle, CheckCircle2, Lock } from 'lucide-react';

export const DocumentationModule: React.FC = () => {
  const [activeDocTab, setActiveDocTab] = useState<'boundaries' | 'model_card' | 'dataset_card' | 'threat_model'>('boundaries');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">Scientific Documentation & Safety Cards</h2>
            <span className="text-[10px] font-mono-telemetry bg-[#8b0000]/10 text-[#8b0000] px-2 py-0.5 rounded font-semibold">
              SCIENTIFIC HONESTY
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            Formal technical specifications, ethical boundaries, threat models, and model provenance cards.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-lg silk-border bg-white text-xs font-mono-telemetry">
          {[
            { id: 'boundaries', label: 'Boundaries & Ethics' },
            { id: 'model_card', label: 'Model Card' },
            { id: 'dataset_card', label: 'Dataset Card' },
            { id: 'threat_model', label: 'Threat Model' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveDocTab(tab.id as any)}
              className={`px-3 py-1 rounded transition-colors ${
                activeDocTab === tab.id
                  ? 'bg-[#8b0000] text-white font-medium'
                  : 'text-[#0f172a]/70 hover:bg-[#0f172a]/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Viewport */}
      <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
        {activeDocTab === 'boundaries' && (
          <div className="space-y-6 text-xs text-[#0f172a]/80 leading-relaxed font-sans max-w-4xl">
            <div className="p-4 rounded-lg bg-amber-50 silk-border border-amber-200 text-amber-950 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-sm mb-1">Non-Negotiable Scientific Principles</strong>
                NeuroKey enforces strict scientific truthfulness. Electroencephalography records spatially smeared microvolt fluctuations from synchronous postsynaptic potentials. It is physically incapable of decoding private verbal thoughts or internal monologues.
              </div>
            </div>

            <div>
              <h3 className="font-serif-headline text-lg font-semibold text-[#0f172a] mb-2">1. Scope of Electrophysiological Decoding</h3>
              <p>
                NeuroKey implements bounded, supervised pattern recognition over motor imagery tasks (kinesthetic imagination of left hand, right hand, feet, and baseline rest). These tasks induce measurable Event-Related Desynchronization (ERD) in the sensorimotor mu (8–12 Hz) and beta (13–30 Hz) frequency rhythms across electrodes C3 and C4.
              </p>
            </div>

            <div>
              <h3 className="font-serif-headline text-lg font-semibold text-[#0f172a] mb-2">2. Distinction of System Modes</h3>
              <ul className="list-disc pl-5 space-y-1 font-mono-telemetry text-[11px]">
                <li><strong>SIMULATION:</strong> Deterministic synthetic signal generation with simulated physiological artifacts.</li>
                <li><strong>EXPERIMENTAL:</strong> Real-time feature extraction pipeline running with simulated inputs or laboratory replay datasets.</li>
                <li><strong>VALIDATED:</strong> Peer-reviewed performance verified against non-leaking cross-validation protocols.</li>
                <li><strong>HARDWARE CONNECTED:</strong> Active USB/BLE connection to verified commercial or research amplifier hardware.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif-headline text-lg font-semibold text-[#0f172a] mb-2">3. Medical and Diagnostic Disclaimers</h3>
              <p>
                NeuroKey is exclusively an engineering and research platform. It is <strong>NOT a certified medical device</strong> and must never be utilized for clinical diagnostics, therapeutic intervention, epilepsy monitoring, or life-critical control.
              </p>
            </div>
          </div>
        )}

        {activeDocTab === 'model_card' && (
          <div className="space-y-4 text-xs font-mono-telemetry text-[#0f172a]/80 max-w-4xl">
            <h3 className="font-serif-headline text-base font-semibold text-[#0f172a]">Model Card: v1.0.0-rf-baseline</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/50 block">Architecture</span>
                <span className="font-bold text-[#0f172a]">Random Forest Ensemble (100 Trees)</span>
              </div>
              <div className="p-3 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/50 block">Input Dimensionality</span>
                <span className="font-bold text-[#0f172a]">32-Feature Vector (8 Channels &times; 4 Frequency Bands)</span>
              </div>
              <div className="p-3 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/50 block">Inference Latency</span>
                <span className="font-bold text-[#0284c7]">2.4 ms (CPU Native)</span>
              </div>
              <div className="p-3 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/50 block">Abstention Policy</span>
                <span className="font-bold text-[#8b0000]">Softmax &lt; 0.65 or SNR &lt; 10dB &rarr; Force Abstain</span>
              </div>
            </div>

            <div className="mt-4 pt-3 silk-border-t">
              <span className="font-bold block mb-1">Intended Use & Known Failure Modes:</span>
              <p className="text-xs font-sans text-[#0f172a]/70 leading-normal">
                Designed for low-latency supervised intent categorization. Prone to performance degradation during intense ocular blink artifacts (spikes &gt; 100 &mu;V in F3/F4) or jaw clenching (EMG broadband intrusion &gt; 35 Hz). Artifact rejection flags automatically trigger model abstention.
              </p>
            </div>
          </div>
        )}

        {activeDocTab === 'dataset_card' && (
          <div className="space-y-4 text-xs font-mono-telemetry text-[#0f172a]/80 max-w-4xl">
            <h3 className="font-serif-headline text-base font-semibold text-[#0f172a]">Dataset Card: Synthetic BCI-8CH-MI</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/50 block">Channel Montage</span>
                <span className="font-bold text-[#0f172a]">8 Channels: F3, F4, C3, C4, P3, P4, O1, O2 (10-20 Standard)</span>
              </div>
              <div className="p-3 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/50 block">Sampling Rate</span>
                <span className="font-bold text-[#0f172a]">250 Hz (Nyquist: 125 Hz)</span>
              </div>
              <div className="p-3 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/50 block">Classes</span>
                <span className="font-bold text-[#0f172a]">REST, LEFT_HAND, RIGHT_HAND, FEET</span>
              </div>
              <div className="p-3 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/50 block">Stratification</span>
                <span className="font-bold text-[#0284c7]">Participant-Aware (6 Group Folds)</span>
              </div>
            </div>
          </div>
        )}

        {activeDocTab === 'threat_model' && (
          <div className="space-y-4 text-xs font-sans text-[#0f172a]/80 max-w-4xl leading-relaxed">
            <h3 className="font-serif-headline text-base font-semibold text-[#0f172a]">Threat Model & Security Invariants</h3>
            
            <div className="space-y-3">
              <div className="p-3 rounded bg-[#fbfbf9] silk-border flex items-start gap-3">
                <Lock className="w-4 h-4 text-[#8b0000] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#0f172a] mb-0.5">Invariant 1: No Unverified Consequential Actions</strong>
                  Predictions are strictly advisory. Actions labeled as consequential (emergency broadcasts, file deletions, credential changes) are programmatically locked behind explicit human 2-factor confirmation.
                </div>
              </div>

              <div className="p-3 rounded bg-[#fbfbf9] silk-border flex items-start gap-3">
                <Lock className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#0f172a] mb-0.5">Invariant 2: Zero Raw Electrophysiology Egress</strong>
                  Raw microvolt waveforms are never transmitted to external AI endpoints or cloud LLMs. Only confirmed alphanumeric tokens or structured phrases are egressed.
                </div>
              </div>

              <div className="p-3 rounded bg-[#fbfbf9] silk-border flex items-start gap-3">
                <Lock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#0f172a] mb-0.5">Invariant 3: Instant Consent Revocability</strong>
                  A participant can revoke consent at any moment via the navigation bar or privacy panel, halting signal buffers and purging temporary session telemetry immediately.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
