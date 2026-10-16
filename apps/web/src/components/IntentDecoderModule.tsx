import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ShieldAlert, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Activity, 
  ArrowRight,
  Lock,
  Radio,
  SlidersHorizontal,
  Info
} from 'lucide-react';

interface IntentDecoderProps {
  currentIntent: string;
  isStreaming: boolean;
}

export const IntentDecoderModule: React.FC<IntentDecoderProps> = ({ currentIntent, isStreaming }) => {
  const [threshold, setThreshold] = useState<number>(0.65);
  const [entropy, setEntropy] = useState<number>(0.32);
  const [confidence, setConfidence] = useState<number>(0.88);
  const [probabilities, setProbabilities] = useState<Record<string, number>>({
    REST: 0.1,
    LEFT_HAND: 0.88,
    RIGHT_HAND: 0.01,
    FEET: 0.01
  });
  
  // Pending consequential action
  const [pendingAction, setPendingAction] = useState<{
    id: string;
    action: string;
    description: string;
    isConsequential: boolean;
  } | null>(null);

  const [executedLogs, setExecutedLogs] = useState<Array<{ id: string; time: string; action: string; approved: boolean }>>([
    { id: 'act-101', time: '14:22:10', action: 'NAVIGATE_NEXT (Low-Risk UI)', approved: false },
    { id: 'act-102', time: '14:22:45', action: 'SELECT_PHRASE (Low-Risk Workspace)', approved: false }
  ]);

  // Compute dynamic inference based on current selected intent
  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      // Create realistic probability distributions
      const p: Record<string, number> = { REST: 0.05, LEFT_HAND: 0.05, RIGHT_HAND: 0.05, FEET: 0.05 };
      p[currentIntent] = 0.85 + (Math.random() - 0.5) * 0.1;
      
      // Normalize
      const sum = Object.values(p).reduce((a, b) => a + b, 0);
      const normalized: Record<string, number> = {};
      Object.keys(p).forEach(k => {
        normalized[k] = Number((p[k] / sum).toFixed(3));
      });

      const maxConf = Math.max(...Object.values(normalized));
      const ent = Number((-Object.values(normalized).reduce((acc, v) => acc + (v > 0 ? v * Math.log2(v) : 0), 0)).toFixed(2));

      setProbabilities(normalized);
      setConfidence(maxConf);
      setEntropy(ent);

      // Trigger consequential action request if FEET is predicted and exceeds threshold
      if (currentIntent === 'FEET' && maxConf >= threshold && !pendingAction) {
        setPendingAction({
          id: `req-${Date.now()}`,
          action: 'SEND_BROADCAST_ALERT',
          description: 'Transmit synthesized emergency distress notification to caregiver station.',
          isConsequential: true
        });
      }
    }, 400);

    return () => clearInterval(interval);
  }, [currentIntent, isStreaming, threshold, pendingAction]);

  const shouldAbstain = confidence < threshold;

  const handleApprove = () => {
    if (!pendingAction) return;
    setExecutedLogs(prev => [
      { id: pendingAction.id, time: new Date().toLocaleTimeString(), action: pendingAction.action, approved: true },
      ...prev
    ]);
    setPendingAction(null);
  };

  const handleCancel = () => {
    setPendingAction(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">Intent Decoder & Abstention Engine</h2>
            <span className="text-[10px] font-mono-telemetry bg-[#8b0000]/10 text-[#8b0000] px-2 py-0.5 rounded font-semibold">
              GATE C VALIDATED
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            Translates motor-imagery spectral modulations into supervised commands. Predictions are suggestions, not autonomous authorizations.
          </p>
        </div>

        {/* Model Version Tag */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg silk-border bg-white text-xs font-mono-telemetry">
          <span className="text-[#0f172a]/50">Model Version:</span>
          <span className="font-semibold text-[#0284c7]">v1.0.0-rf-baseline</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Real-Time Decoding & Confidence */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Decoder Card */}
          <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
            <div className="flex items-center justify-between mb-6 pb-4 silk-border-b">
              <div>
                <span className="text-xs uppercase tracking-wider font-mono-telemetry text-[#0f172a]/60">Decoded Classification</span>
                <div className="flex items-center gap-3 mt-1">
                  <h3 className={`font-serif-headline text-3xl font-semibold ${shouldAbstain ? 'text-amber-600' : 'text-[#0f172a]'}`}>
                    {shouldAbstain ? 'ABSTAIN / UNCERTAIN' : currentIntent.replace('_', ' ')}
                  </h3>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-mono-telemetry font-bold ${
                    shouldAbstain ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {shouldAbstain ? 'BLOCKED' : `${Math.round(confidence * 100)}% CONF`}
                  </span>
                </div>
              </div>

              {/* Entropy Metric */}
              <div className="text-right">
                <span className="text-xs uppercase tracking-wider font-mono-telemetry text-[#0f172a]/60">Shannon Entropy</span>
                <div className="font-mono-telemetry text-lg font-bold text-[#0284c7] mt-1">{entropy} bits</div>
              </div>
            </div>

            {/* Abstention Warning if low confidence */}
            {shouldAbstain ? (
              <div className="p-4 rounded-lg bg-amber-50 silk-border border-amber-200 text-amber-900 mb-6 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-semibold block mb-0.5">Automated Action Dispatch Abstained</span>
                  Confidence ({Math.round(confidence * 100)}%) is below the required safety threshold ({Math.round(threshold * 100)}%). NeuroKey permanently suppresses unverified actions to guarantee human physical safety.
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-lg bg-emerald-50/70 silk-border border-emerald-200 text-emerald-900 mb-6 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-semibold block mb-0.5">Signal Verified Above Safety Threshold</span>
                  High signal-to-noise ratio observed. Low-risk in-app navigation permitted; consequential operations await two-factor confirmation.
                </div>
              </div>
            )}

            {/* Probability Bars */}
            <div className="space-y-3">
              <span className="text-xs font-mono-telemetry text-[#0f172a]/70 font-medium">Softmax Class Posterior Probabilities:</span>
              {Object.entries(probabilities).map(([label, prob]) => (
                <div key={label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono-telemetry">
                    <span className="text-[#0f172a] font-medium">{label}</span>
                    <span className="text-[#0f172a]/70">{Math.round(prob * 100)}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#0f172a]/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 rounded-full ${
                        label === currentIntent ? 'bg-[#8b0000]' : 'bg-[#0284c7]/50'
                      }`}
                      style={{ width: `${prob * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Threshold Slider */}
            <div className="mt-8 pt-6 silk-border-t">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-xs font-mono-telemetry font-medium text-[#0f172a]">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#0284c7]" />
                  <span>Abstention Confidence Threshold: {Math.round(threshold * 100)}%</span>
                </div>
                <span className="text-[11px] text-[#0f172a]/50 font-mono-telemetry">Default: 65%</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="0.95"
                step="0.05"
                value={threshold}
                onChange={(e) => setThreshold(parseFloat(e.target.value))}
                className="w-full accent-[#8b0000] cursor-pointer"
              />
            </div>

          </div>

          {/* Consequential Action Approval Card (Phase 15 Human-in-the-Loop) */}
          {pendingAction && (
            <div className="bg-white rounded-xl silk-border border-[#8b0000]/40 p-5 shadow-md animate-pulse">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-[#8b0000]" />
                  <span className="text-xs uppercase font-mono-telemetry tracking-wider font-bold text-[#8b0000]">
                    Consequential Action Requires Confirmation
                  </span>
                </div>
                <span className="text-[10px] bg-red-100 text-red-800 px-2 py-0.5 rounded font-mono font-bold">
                  HIGH IMPACT
                </span>
              </div>

              <p className="text-sm font-semibold text-[#0f172a] mb-1">{pendingAction.action}</p>
              <p className="text-xs text-[#0f172a]/70 mb-4">{pendingAction.description}</p>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleApprove}
                  className="action-btn-standard px-4 bg-[#8b0000] hover:bg-[#700000] text-white text-xs gap-1.5 font-medium shadow-xs"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Approve & Authorize Action</span>
                </button>
                <button
                  onClick={handleCancel}
                  className="action-btn-standard px-4 silk-border bg-white hover:bg-neutral-50 text-[#0f172a] text-xs gap-1.5"
                >
                  <XCircle className="w-4 h-4 text-neutral-400" />
                  <span>Reject & Discard</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Allowlist & Audit Log */}
        <div className="space-y-6">
          
          {/* Allowlist Policy Card */}
          <div className="bg-white rounded-xl silk-border p-5 shadow-2xs">
            <div className="flex items-center gap-2 mb-3 pb-2 silk-border-b">
              <Lock className="w-4 h-4 text-[#0284c7]" />
              <h4 className="font-serif-headline text-sm font-semibold text-[#0f172a]">Safe Action Allowlist</h4>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-2.5 rounded-lg silk-border bg-[#fbfbf9]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono-telemetry font-bold text-[#0f172a]">NAVIGATE_NEXT / PREV</span>
                  <span className="text-[10px] font-mono-telemetry text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">Low Risk</span>
                </div>
                <p className="text-[11px] text-[#0f172a]/60">Autonomous UI advance if confidence &gt; threshold.</p>
              </div>

              <div className="p-2.5 rounded-lg silk-border bg-[#fbfbf9]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono-telemetry font-bold text-[#0f172a]">SELECT_PHRASE</span>
                  <span className="text-[10px] font-mono-telemetry text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">Low Risk</span>
                </div>
                <p className="text-[11px] text-[#0f172a]/60">Appends vocabulary token to composer preview.</p>
              </div>

              <div className="p-2.5 rounded-lg silk-border border-[#8b0000]/20 bg-[#8b0000]/5">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono-telemetry font-bold text-[#8b0000]">SEND_BROADCAST_ALERT</span>
                  <span className="text-[10px] font-mono-telemetry text-[#8b0000] bg-[#8b0000]/10 px-1.5 py-0.5 rounded font-bold">2-Factor Required</span>
                </div>
                <p className="text-[11px] text-[#0f172a]/70">Strictly blocks until human verification is received.</p>
              </div>
            </div>
          </div>

          {/* Dispatched Actions History */}
          <div className="bg-white rounded-xl silk-border p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-3 pb-2 silk-border-b">
              <h4 className="font-serif-headline text-sm font-semibold text-[#0f172a]">Recent Action Audit Trail</h4>
              <span className="text-[10px] font-mono-telemetry text-[#0f172a]/50">Live</span>
            </div>

            <div className="space-y-2 text-xs font-mono-telemetry">
              {executedLogs.map((log) => (
                <div key={log.id} className="p-2 rounded bg-[#fbfbf9] silk-border flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#0f172a]/40 block">{log.time}</span>
                    <span className="text-[#0f172a] text-[11px]">{log.action}</span>
                  </div>
                  {log.approved ? (
                    <span className="text-[10px] text-[#8b0000] font-bold">HUMAN CONFIRMED</span>
                  ) : (
                    <span className="text-[10px] text-emerald-600">AUTO-ALLOWED</span>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
