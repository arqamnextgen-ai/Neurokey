import React, { useState } from 'react';
import { Lock, Activity, ShieldCheck, Terminal, Cpu, Database, AlertCircle, RefreshCw } from 'lucide-react';

export const AdminAuditModule: React.FC = () => {
  const [auditLogs] = useState([
    { id: 'aud-901', time: '14:28:10', type: 'CONSENT_GRANTED', actor: 'participant_default', details: 'Version: 2026.1, AllowRaw: false' },
    { id: 'aud-902', time: '14:28:12', type: 'SESSION_INITIALIZED', actor: 'system_core', details: 'SessionID: ses-live-001, Rate: 250Hz' },
    { id: 'aud-903', time: '14:28:15', type: 'ELECTRODE_IMPEDANCE_CHECK', actor: 'hardware_adapter', details: 'All 8 channels < 5.0 kOhm. Status: GOOD' },
    { id: 'aud-904', time: '14:28:30', type: 'INTENT_DECODED', actor: 'inference_engine', details: 'Label: LEFT_HAND, Conf: 0.89, Abstain: false' },
    { id: 'aud-905', time: '14:29:02', type: 'CONSEQUENTIAL_ACTION_REQUESTED', actor: 'policy_engine', details: 'Action: SEND_BROADCAST_ALERT, Target: Caregiver Network' },
    { id: 'aud-906', time: '14:29:05', type: 'ACTION_APPROVED_BY_HUMAN', actor: 'participant_default', details: 'Explicit 2FA human confirmation verified.' }
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">Research Admin & Security Audit Center</h2>
            <span className="text-[10px] font-mono-telemetry bg-[#0f172a]/10 text-[#0f172a] px-2 py-0.5 rounded font-semibold">
              ROLE GATED &bull; RESEARCHER
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            Immutable audit event ledger, hardware diagnostics, and quarantine controls. Zero unauthorized raw data access.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg silk-border bg-white text-xs font-mono-telemetry">
          <span className="text-[#0f172a]/50">Security Invariant:</span>
          <span className="font-semibold text-emerald-700">ENFORCED</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Hardware & Gateway Diagnostics */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl silk-border p-5 shadow-2xs">
            <div className="flex items-center gap-2 mb-4 pb-3 silk-border-b">
              <Cpu className="w-4 h-4 text-[#0284c7]" />
              <h3 className="font-serif-headline text-base font-semibold text-[#0f172a]">Gateway Diagnostics</h3>
            </div>

            <div className="space-y-3 text-xs font-mono-telemetry">
              <div className="flex items-center justify-between p-2 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/60">Source Mode:</span>
                <span className="font-bold text-[#8b0000]">SIMULATION (Deterministic)</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/60">Mean Impedance:</span>
                <span className="font-bold text-[#0f172a]">3.8 k&Omega; (Normal)</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/60">Dropped Packets:</span>
                <span className="font-bold text-emerald-700">0 (0.00%)</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/60">Inference Roundtrip:</span>
                <span className="font-bold text-[#0284c7]">3.8 ms</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/60">Raw EEG Quarantine:</span>
                <span className="font-bold text-emerald-700">LOCKED (Ephemeral RAM)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Structured Audit Log Ledger (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
            <div className="flex items-center justify-between mb-4 pb-3 silk-border-b">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#8b0000]" />
                <h3 className="font-serif-headline text-base font-semibold text-[#0f172a]">Structured Audit Log</h3>
              </div>
              <span className="text-[11px] font-mono-telemetry text-[#0f172a]/50">Tamper-Evident</span>
            </div>

            <div className="space-y-2 text-xs font-mono-telemetry">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-3 rounded-lg bg-[#fbfbf9] silk-border hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-[#0f172a]">{log.type}</span>
                    <span className="text-[#0f172a]/40 text-[11px]">{log.time}</span>
                  </div>
                  <div className="text-[#0f172a]/70 text-[11px] mb-1">Actor: {log.actor}</div>
                  <div className="text-[11px] text-[#0284c7] bg-white p-1.5 rounded silk-border">
                    {log.details}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
