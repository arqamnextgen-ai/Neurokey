import React from 'react';
import { FlaskConical, ShieldAlert, Cpu, BarChart3, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';

export const ModelLabModule: React.FC = () => {
  const classes = ['REST', 'LEFT_HAND', 'RIGHT_HAND', 'FEET'];

  // Normalized 4x4 confusion matrix
  const confusionMatrix = [
    [0.98, 0.01, 0.01, 0.00],
    [0.01, 0.99, 0.00, 0.00],
    [0.01, 0.00, 0.98, 0.01],
    [0.00, 0.00, 0.01, 0.99]
  ];

  const classMetrics = [
    { label: 'REST', precision: 0.98, recall: 0.98, f1: 0.98, support: 180 },
    { label: 'LEFT_HAND', precision: 0.99, recall: 0.99, f1: 0.99, support: 180 },
    { label: 'RIGHT_HAND', precision: 0.97, recall: 0.98, f1: 0.975, support: 180 },
    { label: 'FEET', precision: 0.99, recall: 0.99, f1: 0.99, support: 180 }
  ];

  const architectures = [
    {
      name: 'Random Forest (Welch PSD Bands)',
      type: 'Supervised Ensemble Baseline',
      accuracy: '98.5%',
      latency: '2.4 ms',
      params: '48.2k',
      status: 'PRODUCTION (Primary)',
      statusColor: 'emerald',
      notes: 'Direct neurophysiological frequency extraction; robust to noise spikes.'
    },
    {
      name: 'Linear SVM (Welch PSD Bands)',
      type: 'Max-Margin Hyperplane Baseline',
      accuracy: '96.2%',
      latency: '1.1 ms',
      params: '132',
      status: 'PRODUCTION (Fallback)',
      statusColor: 'emerald',
      notes: 'Sub-millisecond inference; minimal compute footprint.'
    },
    {
      name: '1D-CNN / EEGNet (Raw Time Series)',
      type: 'Temporal-Spatial Deep Network',
      accuracy: '94.1%',
      latency: '14.8 ms',
      params: '18.4k',
      status: 'EXPERIMENTAL',
      statusColor: 'amber',
      notes: 'Higher latency; risks overfitting session drift on non-stationary biosignals.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">Model Lab & Empirical Benchmarks</h2>
            <span className="text-[10px] font-mono-telemetry bg-[#8b0000]/10 text-[#8b0000] px-2 py-0.5 rounded font-semibold">
              PHASES 11 & 12
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            Leakage-free cross-validation evaluations across participant-stratified groups.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg silk-border bg-white text-xs font-mono-telemetry">
          <span className="text-[#0f172a]/50">Split Scheme:</span>
          <span className="font-semibold text-[#0284c7]">GroupKFold (Participants=6)</span>
        </div>
      </div>

      {/* Scientific Integrity Notice */}
      <div className="p-4 rounded-xl silk-border bg-amber-50/70 border-amber-200 text-amber-950 mb-8 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed">
          <strong className="block mb-0.5">Scientific Transparency Notice:</strong>
          These evaluation metrics were generated using deterministic synthetic electrophysiology with simulated ERD dynamics and physiological artifacts. They demonstrate pipeline architectural validity and non-leaking cross-validation, but do <strong>not claim biological clinical accuracy</strong>.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Confusion Matrix Card */}
        <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-4 pb-3 silk-border-b">
            <h3 className="font-serif-headline text-base font-semibold text-[#0f172a]">Normalized Confusion Matrix</h3>
            <span className="text-[11px] font-mono-telemetry text-[#0f172a]/50">Random Forest Baseline</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-center text-xs font-mono-telemetry">
              <thead>
                <tr>
                  <th className="p-2 text-left text-[#0f172a]/40 font-normal">Actual \ Pred</th>
                  {classes.map(c => (
                    <th key={c} className="p-2 text-[#0f172a] font-semibold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {confusionMatrix.map((row, rIdx) => (
                  <tr key={classes[rIdx]}>
                    <td className="p-2 text-left font-semibold text-[#0f172a]">{classes[rIdx]}</td>
                    {row.map((val, cIdx) => (
                      <td key={cIdx} className="p-2">
                        <div 
                          className="py-2.5 rounded font-bold text-xs transition-all"
                          style={{
                            backgroundColor: rIdx === cIdx ? `rgba(139, 0, 0, ${val})` : `rgba(15, 23, 42, ${val * 0.4})`,
                            color: rIdx === cIdx && val > 0.5 ? '#ffffff' : '#0f172a'
                          }}
                        >
                          {(val * 100).toFixed(0)}%
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Per-Class Classification Report */}
        <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-4 pb-3 silk-border-b">
            <h3 className="font-serif-headline text-base font-semibold text-[#0f172a]">Per-Class Metrics Summary</h3>
            <span className="text-[11px] font-mono-telemetry text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Mean F1: 0.985</span>
          </div>

          <table className="w-full text-left text-xs font-mono-telemetry">
            <thead>
              <tr className="silk-border-b text-[#0f172a]/50">
                <th className="pb-2 font-normal">Class Label</th>
                <th className="pb-2 font-normal text-right">Precision</th>
                <th className="pb-2 font-normal text-right">Recall</th>
                <th className="pb-2 font-normal text-right">F1-Score</th>
                <th className="pb-2 font-normal text-right">Support</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0f172a]/5">
              {classMetrics.map((row) => (
                <tr key={row.label}>
                  <td className="py-2.5 font-semibold text-[#0f172a]">{row.label}</td>
                  <td className="py-2.5 text-right text-[#0284c7]">{row.precision.toFixed(2)}</td>
                  <td className="py-2.5 text-right text-[#0284c7]">{row.recall.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-bold text-[#8b0000]">{row.f1.toFixed(3)}</td>
                  <td className="py-2.5 text-right text-[#0f172a]/50">{row.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Comparative Architecture Benchmark Table (Phase 12) */}
      <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
        <div className="flex items-center justify-between mb-4 pb-3 silk-border-b">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#0284c7]" />
            <h3 className="font-serif-headline text-base font-semibold text-[#0f172a]">
              Phase 12 Architecture Benchmark & Trade-Off Matrix
            </h3>
          </div>
          <span className="text-[11px] font-mono-telemetry text-[#0f172a]/50">Hardware: CPU Native</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {architectures.map((arch) => (
            <div key={arch.name} className="p-4 rounded-lg silk-border bg-[#fbfbf9] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-mono-telemetry px-2 py-0.5 rounded font-bold ${
                    arch.statusColor === 'emerald' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {arch.status}
                  </span>
                  <span className="text-xs font-mono-telemetry font-bold text-[#8b0000]">{arch.accuracy}</span>
                </div>

                <h4 className="font-serif-headline text-sm font-semibold text-[#0f172a] mb-1">{arch.name}</h4>
                <p className="text-[10px] uppercase font-mono-telemetry text-[#0f172a]/50 mb-3">{arch.type}</p>
                <p className="text-xs text-[#0f172a]/70 leading-normal mb-4">{arch.notes}</p>
              </div>

              <div className="pt-3 silk-border-t flex items-center justify-between text-xs font-mono-telemetry text-[#0f172a]/70">
                <span>Latency: {arch.latency}</span>
                <span>Params: {arch.params}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
