import React, { useState } from 'react';
import { ShieldCheck, Download, Trash2, Lock } from 'lucide-react';
import { API_BASE } from '../../data/neurokeyData';
import { StatusBadge } from '../ui/StatusBadge';

interface PrivacyConsentViewProps {
  backendOnline: boolean;
}

export const PrivacyConsentView: React.FC<PrivacyConsentViewProps> = ({ backendOnline }) => {
  const [consentActive, setConsentActive] = useState(true);
  const [allowRaw, setAllowRaw] = useState(false);
  const [assistantEnabled, setAssistantEnabled] = useState(false);
  const [audit, setAudit] = useState<{ event: string; ts: string; detail: string }[]>([
    { event: 'CONSENT_GRANTED', ts: 'Session init', detail: 'allow_raw=false · v2026.1' },
  ]);

  const appendAudit = (event: string, detail: string) => {
    setAudit((prev) => [{ event, ts: new Date().toLocaleTimeString(), detail }, ...prev]);
  };

  const toggleConsent = () => {
    if (consentActive) {
      setConsentActive(false);
      appendAudit('CONSENT_REVOKED', 'Immediate acquisition pause recommended');
      if (backendOnline) fetch(`${API_BASE}/api/consent/revoke`, { method: 'POST' }).catch(() => {});
    } else {
      setConsentActive(true);
      appendAudit('CONSENT_GRANTED', `allow_raw=${allowRaw}`);
      if (backendOnline) {
        fetch(`${API_BASE}/api/consent/grant?allow_raw=${allowRaw}`, { method: 'POST' }).catch(() => {});
      }
    }
  };

  const exportJson = () => {
    const bundle = {
      user_id: 'participant_default',
      consent_active: consentActive,
      allow_raw_recording: allowRaw,
      storage_mode: 'in-memory prototype',
      audit_trail: audit,
      exported_at: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'neurokey-privacy-export.json';
    a.click();
    URL.revokeObjectURL(url);
    appendAudit('DATA_EXPORTED', 'JSON-GDPR-PORTABLE bundle downloaded');
  };

  const purge = () => {
    setConsentActive(false);
    setAllowRaw(false);
    appendAudit('DATA_PURGED', 'Irreversible purge executed for participant_default');
    if (backendOnline) fetch(`${API_BASE}/api/consent/purge`, { method: 'POST' }).catch(() => {});
  };

  const toggleAssistant = () => {
    const next = !assistantEnabled;
    setAssistantEnabled(next);
    appendAudit('ASSISTANT_BRIDGE_TOGGLED', `enabled=${next} (sandbox, zero raw egress)`);
    if (backendOnline) {
      fetch(`${API_BASE}/api/assistant/toggle?enabled=${next}`, { method: 'POST' }).catch(() => {});
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#3C9B91]">
            Privacy, Consent &amp; Responsible Governance
          </span>
          <StatusBadge kind={consentActive ? 'IMPLEMENTED' : 'POOR'} label={consentActive ? 'CONSENT ACTIVE' : 'CONSENT REVOKED'} />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#101B2D]">
          Explicit Consent &amp; Data-Minimization Controls
        </h1>
        <p className="text-sm text-[#303A46] max-w-3xl">
          Neural data is treated as high-sensitivity data. Raw waveforms never leave local memory.
          Note: Consent state is currently stored <strong>in memory</strong> and resets on backend restart.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#D8E0E5] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#3C9B91]" />
            <h2 className="font-display text-base font-semibold text-[#101B2D]">
              Participant Consent Lifecycle
            </h2>
          </div>
          <label className="flex items-center justify-between gap-3 rounded-lg border border-[#D8E0E5] p-3 text-xs cursor-pointer">
            <span>Allow raw simulated waveform recording (OFF by default)</span>
            <input
              type="checkbox"
              checked={allowRaw}
              onChange={(e) => setAllowRaw(e.target.checked)}
              className="h-4 w-4 accent-[#3C9B91]"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={toggleConsent}
              className={`rounded-md px-4 py-2 text-xs font-medium text-white ${
                consentActive ? 'bg-[#C96C72] hover:bg-[#b55b61]' : 'bg-[#3C9B91] hover:bg-[#32857C]'
              }`}
            >
              {consentActive ? 'Revoke Consent' : 'Grant Consent'}
            </button>
            <button
              type="button"
              onClick={exportJson}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#D8E0E5] px-3 py-2 text-xs font-medium text-[#101B2D] hover:border-[#3C9B91]"
            >
              <Download className="w-3.5 h-3.5" /> Export JSON
            </button>
            <button
              type="button"
              onClick={purge}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#C96C72]/50 px-3 py-2 text-xs font-medium text-[#7F2D33] hover:bg-[#C96C72]/10"
            >
              <Trash2 className="w-3.5 h-3.5" /> Purge Records
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-[#D8E0E5] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#8277B5]" />
              <h2 className="font-display text-base font-semibold text-[#101B2D]">
                Scoped AI Assistant Bridge
              </h2>
            </div>
            <StatusBadge kind="EXPERIMENTAL" label={assistantEnabled ? 'ENABLED' : 'DISABLED'} />
          </div>
          <p className="text-xs text-[#303A46] leading-relaxed">
            Disabled by default. Even when enabled in sandbox mode, only confirmed text intent tokens
            are previewed—zero raw bioelectric waveforms are transmitted.
          </p>
          <button
            type="button"
            onClick={toggleAssistant}
            className={`rounded-md px-4 py-2 text-xs font-medium ${
              assistantEnabled
                ? 'bg-[#101B2D] text-white'
                : 'border border-[#8277B5] text-[#4A4175] hover:bg-[#8277B5]/10'
            }`}
          >
            {assistantEnabled ? 'Disable Sandbox Bridge' : 'Enable Sandbox Bridge'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#D8E0E5] bg-white overflow-hidden">
        <div className="border-b border-[#D8E0E5] px-5 py-3 bg-[#F7F8F7] font-display text-sm font-semibold text-[#101B2D]">
          Audit Trail Ledger (In-Memory)
        </div>
        <ul className="divide-y divide-[#D8E0E5]">
          {audit.map((a, idx) => (
            <li key={idx} className="px-5 py-3 flex flex-wrap justify-between gap-2 text-xs font-mono-tech">
              <span className="font-semibold text-[#101B2D]">{a.event}</span>
              <span className="text-[#303A46]">{a.detail}</span>
              <span className="text-[#303A46]/70">{a.ts}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
