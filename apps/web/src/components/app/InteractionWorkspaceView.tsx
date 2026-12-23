import React, { useState } from 'react';
import { Volume2, ShieldAlert, Check, X, RotateCcw, Send } from 'lucide-react';
import {
  API_BASE,
  ASSISTIVE_PHRASES,
  type MotorIntent,
} from '../../data/neurokeyData';
import { StatusBadge } from '../ui/StatusBadge';

interface HistoryItem {
  id: string;
  text: string;
  source: string;
  status: 'EXECUTED' | 'CANCELLED' | 'PENDING_APPROVAL';
  timestamp: string;
}

interface InteractionWorkspaceViewProps {
  currentIntent: MotorIntent;
  backendOnline: boolean;
}

export const InteractionWorkspaceView: React.FC<InteractionWorkspaceViewProps> = ({
  currentIntent,
  backendOnline,
}) => {
  const [draft, setDraft] = useState('I would like water, please.');
  const [pendingAlert, setPendingAlert] = useState<{ id: string; text: string } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: 'h-1',
      text: 'Yes, that matches my intent.',
      source: 'LEFT_HAND (Simulated · 89%)',
      status: 'EXECUTED',
      timestamp: 'Session start',
    },
  ]);

  const selectPhrase = (text: string, consequential?: boolean) => {
    if (consequential) {
      const id = `req-${Date.now()}`;
      setPendingAlert({ id, text });
      if (backendOnline) {
        fetch(`${API_BASE}/api/actions/dispatch?intent=FEET&confidence=0.88`, {
          method: 'POST',
        }).catch(() => {});
      }
      return;
    }
    setDraft(text);
  };

  const commitDraft = () => {
    if (!draft.trim()) return;
    setHistory((prev) => [
      {
        id: `h-${Date.now()}`,
        text: draft.trim(),
        source: `${currentIntent} (User-confirmed)`,
        status: 'EXECUTED',
        timestamp: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
  };

  const speakPreview = () => {
    if ('speechSynthesis' in window && draft.trim()) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(draft.trim()));
    }
  };

  const confirmAlert = (approved: boolean) => {
    if (!pendingAlert) return;
    setHistory((prev) => [
      {
        id: pendingAlert.id,
        text: pendingAlert.text,
        source: 'FEET → SEND_BROADCAST_ALERT',
        status: approved ? 'EXECUTED' : 'CANCELLED',
        timestamp: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
    setPendingAlert(null);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#3C9B91]">
            Interaction &amp; Thought-to-Text Research Workspace
          </span>
          <StatusBadge kind="EXPERIMENTAL" label="TASK-BOUNDED ONLY" />
          <StatusBadge kind="SIMULATED" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#101B2D]">
          Assistive Communication with Human Confirmation
        </h1>
        <p className="text-sm text-[#303A46] max-w-3xl">
          This workspace demonstrates task-bounded phrase selection—<strong>not</strong> unrestricted
          inner-speech decoding. Every prediction is a suggestion that the user may inspect, edit,
          reject, or approve.
        </p>
      </div>

      {/* Active Prediction + Uncertainty Strip */}
      <div className="rounded-xl border border-[#D8E0E5] bg-white p-5 grid sm:grid-cols-4 gap-4 items-center">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
            Active Input State
          </div>
          <div className="font-mono-tech text-base font-semibold text-[#101B2D] mt-0.5">
            {currentIntent}
          </div>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
            Confidence / Uncertainty
          </div>
          <div className="font-mono-tech text-base font-semibold text-[#8277B5] mt-0.5">
            84.0% · H = 0.62 bits
          </div>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
            Processing Mode
          </div>
          <div className="text-xs font-medium text-[#101B2D] mt-0.5">
            Local SafeActionEngine
          </div>
        </div>
        <div className="flex sm:justify-end">
          <StatusBadge kind={currentIntent === 'FEET' ? 'APPROVAL' : 'IMPLEMENTED'} />
        </div>
      </div>

      {/* Consequential Action Human Approval Gate */}
      {pendingAlert && (
        <div
          role="alertdialog"
          aria-labelledby="approval-title"
          className="rounded-xl border-2 border-[#C96C72] bg-[#C96C72]/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#C96C72] shrink-0 mt-0.5" />
            <div>
              <h2 id="approval-title" className="font-display text-sm font-semibold text-[#7F2D33]">
                Human Approval Required — Consequential Action
              </h2>
              <p className="text-xs text-[#5B2125] mt-0.5">
                “{pendingAlert.text}” is allowlisted as <span className="font-mono-tech">SEND_BROADCAST_ALERT</span> and cannot execute autonomously.
              </p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => confirmAlert(true)}
              className="inline-flex items-center gap-1 rounded-md bg-[#101B2D] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#3C9B91]"
            >
              <Check className="w-3.5 h-3.5" /> Approve
            </button>
            <button
              type="button"
              onClick={() => confirmAlert(false)}
              className="inline-flex items-center gap-1 rounded-md border border-[#C96C72] bg-white px-3 py-1.5 text-xs font-medium text-[#7F2D33]"
            >
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* Editable Phrase Composer */}
      <div className="rounded-xl border border-[#D8E0E5] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <label htmlFor="t2t-draft" className="font-display text-base font-semibold text-[#101B2D]">
            Output Buffer (Editable User Correction)
          </label>
          <span className="font-mono-tech text-[10px] text-[#303A46]">
            Browser-local · Zero cloud LLM egress
          </span>
        </div>
        <textarea
          id="t2t-draft"
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="w-full rounded-lg border border-[#D8E0E5] bg-[#F7F8F7] px-4 py-3 text-base text-[#101B2D] focus:border-[#3C9B91] focus:outline-none"
          placeholder="Select a phrase below or edit directly..."
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={commitDraft}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#3C9B91] px-4 py-2 text-xs font-medium text-white hover:bg-[#32857C]"
          >
            <Send className="w-3.5 h-3.5" /> Confirm &amp; Log Phrase
          </button>
          <button
            type="button"
            onClick={speakPreview}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D8E0E5] bg-white px-4 py-2 text-xs font-medium text-[#101B2D] hover:border-[#3C9B91]"
          >
            <Volume2 className="w-3.5 h-3.5" /> Speech Preview
          </button>
          <button
            type="button"
            onClick={() => setDraft('')}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D8E0E5] bg-white px-3 py-2 text-xs text-[#303A46] hover:border-[#C96C72]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Clear
          </button>
        </div>
      </div>

      {/* Phrase Bank */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {ASSISTIVE_PHRASES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPhrase(p.text, p.consequential)}
            className={`rounded-xl border p-4 text-left transition-colors ${
              p.consequential
                ? 'border-[#C96C72]/50 bg-[#C96C72]/5 hover:border-[#C96C72]'
                : 'border-[#D8E0E5] bg-white hover:border-[#3C9B91]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#3C9B91]">
                {p.category} · {p.intentHint}
              </span>
              {p.consequential && <StatusBadge kind="APPROVAL" label="2-STEP" />}
            </div>
            <div className="text-sm font-medium text-[#101B2D]">{p.text}</div>
          </button>
        ))}
      </div>

      {/* Output History */}
      <div className="rounded-xl border border-[#D8E0E5] bg-white overflow-hidden">
        <div className="border-b border-[#D8E0E5] px-5 py-3 bg-[#F7F8F7] font-display text-sm font-semibold text-[#101B2D]">
          Interaction Output History
        </div>
        <ul className="divide-y divide-[#D8E0E5]">
          {history.map((item) => (
            <li key={item.id} className="px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <div className="font-medium text-[#101B2D]">“{item.text}”</div>
                <div className="font-mono-tech text-[10px] text-[#303A46]">
                  {item.source} · {item.timestamp}
                </div>
              </div>
              <StatusBadge
                kind={item.status === 'EXECUTED' ? 'IMPLEMENTED' : 'POOR'}
                label={item.status}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
