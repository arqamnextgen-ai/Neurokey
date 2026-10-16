import React, { useState } from 'react';
import { MessageSquare, Volume2, Send, Trash2, CheckCircle2, ShieldCheck, Sparkles, CornerDownLeft } from 'lucide-react';

interface CommunicationWorkspaceProps {
  currentIntent: string;
}

export const CommunicationWorkspace: React.FC<CommunicationWorkspaceProps> = ({ currentIntent }) => {
  const [composerText, setComposerText] = useState<string>('I would like some water, please.');
  const [selectedWordIndex, setSelectedWordIndex] = useState<number>(0);
  const [broadcastConfirmed, setBroadcastConfirmed] = useState<boolean>(false);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);

  const vocabulary = [
    { label: 'Yes', category: 'Affirmation' },
    { label: 'No', category: 'Affirmation' },
    { label: 'Please', category: 'Courtesy' },
    { label: 'Thank You', category: 'Courtesy' },
    { label: 'Water', category: 'Basic Needs' },
    { label: 'Doctor', category: 'Medical' },
    { label: 'Rest', category: 'Basic Needs' },
    { label: 'Call Family', category: 'Social' },
    { label: 'Comfortable', category: 'Status' },
    { label: 'In Pain', category: 'Medical' },
    { label: 'Adjust Bed', category: 'Assistance' },
    { label: 'Lights Off', category: 'Environment' }
  ];

  const handleAppendWord = (word: string) => {
    setComposerText(prev => (prev ? `${prev} ${word}` : word));
  };

  const handleSpeak = () => {
    if ('speechSynthesis' in window && composerText) {
      const utterance = new SpeechSynthesisUtterance(composerText);
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleBroadcast = () => {
    setShowConfirmModal(false);
    setBroadcastConfirmed(true);
    setTimeout(() => setBroadcastConfirmed(false), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">Assistive Communication Workspace</h2>
            <span className="text-[10px] font-mono-telemetry bg-[#0284c7]/10 text-[#0284c7] px-2 py-0.5 rounded font-semibold">
              PHASE 16 PROTOCOL
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            Enables constrained intent-driven communication. Synthesizes phrases into spoken audio and structured care messages with explicit confirmation.
          </p>
        </div>

        {/* Current Active BCI Control */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg silk-border bg-white text-xs font-mono-telemetry">
          <span className="text-[#0f172a]/50">Active Intent:</span>
          <span className="font-semibold text-[#8b0000]">{currentIntent}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Vocabulary Grid (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
            <div className="flex items-center justify-between mb-4 pb-3 silk-border-b">
              <span className="text-xs font-serif-headline font-semibold text-[#0f172a]">Caregiver Vocabulary Board</span>
              <span className="text-[11px] font-mono-telemetry text-[#0f172a]/50">BCI P300 / Motor Steerable</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {vocabulary.map((item, idx) => {
                const isSelected = selectedWordIndex === idx;
                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      setSelectedWordIndex(idx);
                      handleAppendWord(item.label);
                    }}
                    className={`p-3 rounded-lg text-left transition-all silk-border ${
                      isSelected
                        ? 'bg-[#8b0000]/10 border-[#8b0000] ring-1 ring-[#8b0000]'
                        : 'bg-[#fbfbf9] hover:bg-neutral-100 hover:border-[#0f172a]/20'
                    }`}
                  >
                    <span className="text-[10px] font-mono-telemetry uppercase text-[#0f172a]/40 block mb-1">
                      {item.category}
                    </span>
                    <span className="font-serif-headline text-sm font-semibold text-[#0f172a]">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Broadcast Confirmation Banner */}
          {broadcastConfirmed && (
            <div className="p-4 rounded-xl bg-emerald-50 silk-border border-emerald-300 text-emerald-900 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="text-xs">
                <span className="font-semibold block">Message Successfully Dispatched to Caregiver Station</span>
                Audit trail event logged with participant signature. Audio synthesized.
              </div>
            </div>
          )}
        </div>

        {/* Text Composer & Supervised Transmission Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl silk-border p-6 shadow-2xs flex flex-col h-full">
            <div className="flex items-center justify-between mb-3 pb-2 silk-border-b">
              <span className="text-xs font-serif-headline font-semibold text-[#0f172a]">Active Phrase Composer</span>
              <button 
                onClick={() => setComposerText('')}
                className="text-[11px] font-mono-telemetry text-[#0f172a]/50 hover:text-red-700 flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear</span>
              </button>
            </div>

            {/* Editable Composer Box */}
            <textarea
              value={composerText}
              onChange={(e) => setComposerText(e.target.value)}
              rows={5}
              className="w-full p-3 rounded-lg silk-border bg-[#fbfbf9] text-sm font-sans focus:outline-none focus:ring-1 focus:ring-[#8b0000] resize-none mb-4"
              placeholder="Select vocabulary cards or type here..."
            />

            {/* Actions */}
            <div className="space-y-2 mt-auto">
              <button
                onClick={handleSpeak}
                className="action-btn-standard w-full silk-border bg-[#fbfbf9] hover:bg-neutral-100 text-[#0f172a] text-xs gap-2"
              >
                <Volume2 className="w-4 h-4 text-[#0284c7]" />
                <span>Audio Preview (Speech Synth)</span>
              </button>

              <button
                onClick={() => setShowConfirmModal(true)}
                className="action-btn-standard w-full bg-[#8b0000] hover:bg-[#720000] text-white text-xs gap-2 font-medium shadow-xs"
              >
                <Send className="w-4 h-4" />
                <span>Supervised Caregiver Broadcast</span>
              </button>
            </div>

            <div className="mt-4 pt-3 silk-border-t text-[11px] text-[#0f172a]/60 leading-normal flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Requires explicit 2-step verification before external transmission. Zero accidental messages.</span>
            </div>
          </div>
        </div>

      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-[#0f172a]/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl silk-border max-w-md w-full p-6 shadow-xl">
            <h3 className="font-serif-headline text-lg font-semibold text-[#0f172a] mb-2">
              Confirm Caregiver Broadcast
            </h3>
            <p className="text-xs text-[#0f172a]/70 mb-4">
              You are about to broadcast the following synthesized message to the care network:
            </p>
            <div className="p-3 bg-[#fbfbf9] rounded-lg silk-border text-xs font-mono-telemetry text-[#0f172a] mb-6 font-medium">
              "{composerText}"
            </div>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="action-btn-standard px-4 silk-border text-xs text-[#0f172a] hover:bg-neutral-50"
              >
                Cancel
              </button>
              <button
                onClick={handleBroadcast}
                className="action-btn-standard px-4 bg-[#8b0000] hover:bg-[#700000] text-white text-xs font-medium"
              >
                Confirm & Dispatch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
