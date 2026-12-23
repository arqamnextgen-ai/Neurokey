import React, { useState } from 'react';
import { AlertTriangle, BrainCircuit } from 'lucide-react';
import { REFERENCE_BENCHMARKS } from '../../data/neurokeyData';
import { StatusBadge } from '../ui/StatusBadge';

const SYNTH_CM = [
  [180, 0, 0, 0],
  [0, 180, 0, 0],
  [0, 0, 180, 0],
  [0, 0, 0, 180],
];
const CLASSES = ['REST', 'LEFT_HAND', 'RIGHT_HAND', 'FEET'];

export const ModelWorkspaceView: React.FC = () => {
  const [threshold, setThreshold] = useState(0.65);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8277B5]">
            Model Workspace · v1.0.0-rf-baseline
          </span>
          <StatusBadge kind="SIMULATED" label="SYNTHETIC TRAINING DATA" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#101B2D]">
          Classification Baselines, Uncertainty &amp; Abstention
        </h1>
        <p className="text-sm text-[#303A46] max-w-3xl">
          Inspect the verified scikit-learn Random Forest artifact (`services/inference/model_artifacts/model.pkl`),
          adjust the local abstention threshold preview, and compare against static reference figures.
        </p>
      </div>

      {/* Honesty Notice */}
      <div className="rounded-xl border border-[#D4A45F]/50 bg-[#D4A45F]/12 p-4 flex items-start gap-3 text-xs text-[#5E4115]">
        <AlertTriangle className="h-4 w-4 text-[#D4A45F] shrink-0 mt-0.5" />
        <div>
          <strong>Scientific Integrity Disclosure:</strong> In{' '}
          <span className="font-mono-tech">benchmark_report.json</span>, all three trained classical
          baselines achieve <strong>100.0% balanced accuracy</strong> on the 720-trial synthetic
          dataset because simulated contralateral mu attenuation is cleanly separable. Real human
          EEG accuracy is substantially lower and subject to drift, artifacts, and inter-subject
          variability.
        </div>
      </div>

      {/* Abstention Threshold Control */}
      <div className="rounded-xl border border-[#D8E0E5] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-[#8277B5]" />
            <h2 className="font-display text-lg font-semibold text-[#101B2D]">
              Abstention Threshold Policy
            </h2>
          </div>
          <span className="font-mono-tech text-sm font-semibold text-[#8277B5]">
            τ = {(threshold * 100).toFixed(0)}%
          </span>
        </div>
        <input
          type="range"
          min={0.5}
          max={0.95}
          step={0.01}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          className="w-full accent-[#8277B5]"
          aria-label="Abstention confidence threshold"
        />
        <p className="text-xs text-[#303A46]">
          Whenever <span className="font-mono-tech">max(P) &lt; {(threshold * 100).toFixed(0)}%</span> or any EEG channel
          reports <span className="font-mono-tech">QUALITY: POOR</span>, the inference service forces{' '}
          <span className="font-mono-tech font-medium">ABSTAIN / UNCERTAIN</span> and blocks automated action dispatch.
        </p>
      </div>

      {/* Architecture Comparison Table */}
      <div className="rounded-xl border border-[#D8E0E5] bg-white overflow-hidden">
        <div className="border-b border-[#D8E0E5] px-6 py-4 flex flex-wrap items-center justify-between gap-2 bg-[#F7F8F7]">
          <h2 className="font-display text-base font-semibold text-[#101B2D]">
            Model Comparison (Trained vs Illustrative Reference)
          </h2>
          <StatusBadge kind="ILLUSTRATIVE" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#D8E0E5] bg-[#F7F8F7]/60 font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
              <tr>
                <th className="px-5 py-3">Architecture</th>
                <th className="px-5 py-3">Features</th>
                <th className="px-5 py-3">Synthetic Split (Actual)</th>
                <th className="px-5 py-3">Ref. Report (Static)</th>
                <th className="px-5 py-3">Latency</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0E5]">
              {REFERENCE_BENCHMARKS.map((m) => (
                <tr key={m.name} className="hover:bg-[#F7F8F7]">
                  <td className="px-5 py-3">
                    <div className="font-medium text-[#101B2D]">{m.name}</div>
                    <div className="text-[11px] text-[#303A46]">{m.type}</div>
                  </td>
                  <td className="px-5 py-3 font-mono-tech text-[11px] text-[#303A46]">{m.features}</td>
                  <td className="px-5 py-3 font-mono-tech font-medium text-[#101B2D]">
                    {m.syntheticActual !== null ? `${m.syntheticActual.toFixed(1)}%` : 'Not trained'}
                  </td>
                  <td className="px-5 py-3 font-mono-tech text-[#8277B5]">
                    {m.referenceAccuracy.toFixed(1)}%
                  </td>
                  <td className="px-5 py-3 font-mono-tech text-[#303A46]">{m.latencyMs} ms</td>
                  <td className="px-5 py-3">
                    <StatusBadge kind={m.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Synthetic Confusion Matrix */}
      <div className="rounded-xl border border-[#D8E0E5] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-[#101B2D]">
              Random Forest Confusion Matrix (720 Synthetic Trials)
            </h2>
            <p className="text-xs text-[#303A46]">
              Source: <span className="font-mono-tech">services/inference/model_artifacts/metadata.json</span> (GroupKFold, 5 splits)
            </p>
          </div>
          <StatusBadge kind="SIMULATED" label="SYNTHETIC MATRIX" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full max-w-lg text-center font-mono-tech text-xs border-collapse">
            <thead>
              <tr>
                <th className="p-2 text-[10px] text-[#303A46] text-left">True \ Pred</th>
                {CLASSES.map((c) => (
                  <th key={c} className="p-2 text-[10px] text-[#303A46]">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SYNTH_CM.map((row, rIdx) => (
                <tr key={CLASSES[rIdx]}>
                  <th className="p-2 text-left text-[10px] text-[#101B2D] font-semibold">
                    {CLASSES[rIdx]}
                  </th>
                  {row.map((val, cIdx) => (
                    <td
                      key={cIdx}
                      className={`p-3 border border-[#D8E0E5] ${
                        val > 0 ? 'bg-[#3C9B91]/18 text-[#101B2D] font-semibold' : 'bg-[#F7F8F7] text-[#303A46]/45'
                      }`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
