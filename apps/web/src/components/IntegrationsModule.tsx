import React, { useState } from 'react';
import { Terminal, Shield, CheckCircle, AlertCircle, Play, Eye, Lock, Cpu, Sparkles } from 'lucide-react';

export const IntegrationsModule: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState<boolean>(false);
  const [sandboxActive, setSandboxActive] = useState<boolean>(true);
  const [selectedScope, setSelectedScope] = useState<string>('ui.read');
  const [generatedPlan, setGeneratedPlan] = useState<{
    id: string;
    intent: string;
    prompt: string;
    scopes: string[];
    steps: Array<{ step: number; action: string; target: string; requiresApproval: boolean }>;
    status: 'PENDING_REVIEW' | 'APPROVED';
  } | null>(null);

  const handleGeneratePlan = () => {
    setGeneratedPlan({
      id: `plan-${Date.now()}`,
      intent: 'SEND_BROADCAST_ALERT',
      prompt: 'Synthesize caregiver broadcast and log urgent notification checkpoint',
      scopes: ['speech.synthesize', 'external.notify', 'audit.write'],
      steps: [
        { step: 1, action: 'SPEECH_SYNTHESIS', target: 'audio_engine', requiresApproval: false },
        { step: 2, action: 'DISPATCH_SMS_CAREGIVER', target: 'sms_gateway_sandbox', requiresApproval: true },
        { step: 3, action: 'COMMIT_AUDIT_LOG', target: 'immutable_audit_store', requiresApproval: false }
      ],
      status: 'PENDING_REVIEW'
    });
  };

  const handleApprovePlan = () => {
    if (generatedPlan) {
      setGeneratedPlan({ ...generatedPlan, status: 'APPROVED' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">AI Assistant Bridge & AURIX Connector</h2>
            <span className="text-[10px] font-mono-telemetry bg-[#0284c7]/10 text-[#0284c7] px-2 py-0.5 rounded font-semibold">
              PHASES 17 & 18 &bull; SANDBOX
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            Translates confirmed intent tokens into scoped natural-language workflows. Disabled by default; zero raw EEG transmission.
          </p>
        </div>

        {/* Master Connector Toggle */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono-telemetry text-[#0f172a]/60">Agent Bridge:</span>
          <button
            onClick={() => setIsEnabled(!isEnabled)}
            className={`action-btn-standard px-3.5 text-xs font-medium transition-all ${
              isEnabled
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'silk-border bg-white text-[#0f172a] hover:bg-neutral-50'
            }`}
          >
            {isEnabled ? 'ENABLED (SANDBOX)' : 'DISABLED (SAFE)'}
          </button>
        </div>
      </div>

      {!isEnabled ? (
        <div className="bg-white rounded-xl silk-border p-8 text-center max-w-xl mx-auto my-8 shadow-2xs">
          <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4 text-[#0f172a]/50">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="font-serif-headline text-xl font-semibold text-[#0f172a] mb-2">
            AI Assistant Bridge is Currently Disabled
          </h3>
          <p className="text-xs text-[#0f172a]/70 leading-relaxed mb-6">
            In accordance with Section 10 of the NeuroKey specification, AI and multi-agent integrations remain strictly inactive until explicitly configured. The core BCI platform functions independently without external AI dependencies.
          </p>
          <button
            onClick={() => setIsEnabled(true)}
            className="action-btn-standard px-5 bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-medium"
          >
            Enable Sandboxed Connector
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Workflow Plan Simulator (2 Columns) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
              <div className="flex items-center justify-between mb-4 pb-3 silk-border-b">
                <span className="text-xs font-serif-headline font-semibold text-[#0f172a]">Multi-Step Workflow Plan Generator</span>
                <span className="text-[11px] font-mono-telemetry text-[#0284c7]">Sandbox Isolation: ACTIVE</span>
              </div>

              <p className="text-xs text-[#0f172a]/70 mb-4 leading-normal">
                Generates a structured execution graph based on confirmed BCI commands. Steps requiring elevated privileges enforce human approval checkpoints.
              </p>

              <button
                onClick={handleGeneratePlan}
                className="action-btn-standard px-4 bg-[#8b0000] hover:bg-[#700000] text-white text-xs gap-1.5 font-medium shadow-xs mb-6"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Simulate Plan for 'SEND_BROADCAST_ALERT'</span>
              </button>

              {generatedPlan && (
                <div className="p-4 rounded-xl silk-border bg-[#fbfbf9]">
                  <div className="flex items-center justify-between mb-3 pb-2 silk-border-b">
                    <span className="font-mono-telemetry text-xs font-semibold text-[#0f172a]">
                      Plan ID: {generatedPlan.id}
                    </span>
                    <span className={`text-[10px] font-mono-telemetry px-2 py-0.5 rounded font-bold ${
                      generatedPlan.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {generatedPlan.status}
                    </span>
                  </div>

                  <p className="text-xs text-[#0f172a]/80 mb-3">
                    <strong>Interpreted Objective:</strong> {generatedPlan.prompt}
                  </p>

                  <div className="space-y-2 mb-4">
                    {generatedPlan.steps.map((s) => (
                      <div key={s.step} className="p-2.5 rounded silk-border bg-white flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#0f172a]/5 flex items-center justify-center font-mono-telemetry text-[11px]">
                            {s.step}
                          </span>
                          <span className="font-mono-telemetry font-medium text-[#0f172a]">{s.action}</span>
                          <span className="text-[11px] text-[#0f172a]/50">&rarr; {s.target}</span>
                        </div>
                        {s.requiresApproval && (
                          <span className="text-[10px] font-mono-telemetry text-[#8b0000] bg-[#8b0000]/10 px-1.5 py-0.5 rounded font-bold">
                            Requires Checkpoint
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {generatedPlan.status === 'PENDING_REVIEW' && (
                    <div className="flex items-center justify-end gap-3 pt-3 silk-border-t">
                      <button
                        onClick={handleApprovePlan}
                        className="action-btn-standard px-4 bg-emerald-700 hover:bg-emerald-800 text-white text-xs gap-1.5 font-medium"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Approve Sandboxed Execution</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Scope Isolation & Security Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl silk-border p-5 shadow-2xs">
              <h4 className="font-serif-headline text-sm font-semibold text-[#0f172a] mb-3 pb-2 silk-border-b">
                Capability Scopes & Sandboxing
              </h4>

              <div className="space-y-2.5 text-xs">
                {[
                  { scope: 'ui.read', desc: 'Read active UI tab and viewport state.', allowed: true },
                  { scope: 'speech.synthesize', desc: 'Trigger local Web Speech API synthesis.', allowed: true },
                  { scope: 'caregiver.notify', desc: 'Post simulated webhook payload.', allowed: true },
                  { scope: 'system.exec', desc: 'Arbitrary shell execution (PERMANENTLY BLOCKED)', allowed: false }
                ].map((s) => (
                  <div key={s.scope} className="p-2 rounded silk-border bg-[#fbfbf9]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono-telemetry font-bold text-[#0f172a]">{s.scope}</span>
                      <span className={`text-[10px] font-mono-telemetry font-semibold ${s.allowed ? 'text-emerald-700' : 'text-red-700'}`}>
                        {s.allowed ? 'SANDBOX PERMITTED' : 'DENIED'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#0f172a]/60">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
