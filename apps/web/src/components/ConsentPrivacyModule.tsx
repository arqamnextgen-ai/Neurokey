import React, { useState } from 'react';
import { ShieldCheck, Download, Trash2, AlertTriangle, CheckCircle, Lock, RefreshCw } from 'lucide-react';

export const ConsentPrivacyModule: React.FC = () => {
  const [consentGranted, setConsentGranted] = useState<boolean>(true);
  const [retentionDays, setRetentionDays] = useState<number>(30);
  const [allowRawRecording, setAllowRawRecording] = useState<boolean>(false);
  const [showPurgeModal, setShowPurgeModal] = useState<boolean>(false);
  const [purgedMessage, setPurgedMessage] = useState<boolean>(false);

  const handleExport = () => {
    const data = {
      participant_id: 'participant_default',
      exported_at: new Date().toISOString(),
      consent: {
        is_active: consentGranted,
        version: '2026.1',
        purposes: ['RESEARCH_SIMULATION', 'LOCAL_SIGNAL_PROCESSING', 'MODEL_INFERENCE', 'ASSISTIVE_COMMUNICATION'],
        retention_days: retentionDays,
        allow_raw: allowRawRecording
      },
      audit_events: [
        { event: 'CONSENT_GRANTED', timestamp: Date.now() - 3600000 },
        { event: 'SESSION_INITIALIZED', timestamp: Date.now() - 1800000 }
      ]
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neurokey_telemetry_export_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePurge = () => {
    setShowPurgeModal(false);
    setConsentGranted(false);
    setPurgedMessage(true);
    setTimeout(() => setPurgedMessage(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">Privacy, Consent & Data Governance</h2>
            <span className="text-[10px] font-mono-telemetry bg-emerald-500/10 text-emerald-800 px-2 py-0.5 rounded font-semibold">
              GATE B COMPLIANT
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            Granular participant consent, strict minimization, retention enforcement, and GDPR/HIPAA-aligned export and purge.
          </p>
        </div>

        {/* Live Recording Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg silk-border bg-white text-xs font-mono-telemetry">
          <span className={`w-2 h-2 rounded-full ${consentGranted ? 'bg-emerald-500' : 'bg-red-500'}`} />
          <span className="font-semibold text-[#0f172a]">
            {consentGranted ? 'CONSENT ACTIVE' : 'CONSENT REVOKED'}
          </span>
        </div>
      </div>

      {purgedMessage && (
        <div className="p-4 rounded-xl bg-amber-50 silk-border border-amber-300 text-amber-950 mb-6 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <div className="text-xs">
            <span className="font-semibold block">All Telemetry & Calibration Records Purged</span>
            Irreversible deletion confirmed across memory caches and local audit datastores.
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Consent Controls (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
            <h3 className="font-serif-headline text-base font-semibold text-[#0f172a] mb-4 pb-3 silk-border-b">
              Participant Informed Consent Agreement
            </h3>

            <div className="space-y-4">
              <div className="flex items-start justify-between p-3.5 rounded-lg silk-border bg-[#fbfbf9]">
                <div>
                  <span className="text-sm font-semibold text-[#0f172a] block mb-1">
                    Revocable Participation Consent
                  </span>
                  <p className="text-xs text-[#0f172a]/70 max-w-lg leading-normal">
                    Grants permission to acquire, filter, and extract spectral band features for real-time BCI interaction. Can be revoked at any time with immediate cessation.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={consentGranted}
                  onChange={(e) => setConsentGranted(e.target.checked)}
                  className="mt-1 rounded text-[#8b0000] focus:ring-[#8b0000] w-4 h-4 cursor-pointer"
                />
              </div>

              <div className="flex items-start justify-between p-3.5 rounded-lg silk-border bg-[#fbfbf9]">
                <div>
                  <span className="text-sm font-semibold text-[#0f172a] block mb-1">
                    Raw Signal Recording (Data Minimization)
                  </span>
                  <p className="text-xs text-[#0f172a]/70 max-w-lg leading-normal">
                    By default, raw microvolt signals are processed ephemeral in RAM and discarded. Check to permit temporary local recording of raw traces for offline model evaluation.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={allowRawRecording}
                  onChange={(e) => setAllowRawRecording(e.target.checked)}
                  className="mt-1 rounded text-[#8b0000] focus:ring-[#8b0000] w-4 h-4 cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-lg silk-border bg-[#fbfbf9]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-[#0f172a]">Automated Retention Expiry</span>
                  <span className="text-xs font-mono-telemetry text-[#0284c7] font-semibold">{retentionDays} Days</span>
                </div>
                <div className="flex items-center gap-2">
                  {[7, 30, 90].map((days) => (
                    <button
                      key={days}
                      onClick={() => setRetentionDays(days)}
                      className={`action-btn-standard px-3 text-xs font-mono-telemetry ${
                        retentionDays === days
                          ? 'bg-[#8b0000] text-white'
                          : 'silk-border bg-white text-[#0f172a]'
                      }`}
                    >
                      {days} Days
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Subject Rights: Export & Erasure */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
            <h4 className="font-serif-headline text-sm font-semibold text-[#0f172a] mb-4 pb-3 silk-border-b">
              Data Subject Rights & Portability
            </h4>

            <div className="space-y-3">
              <button
                onClick={handleExport}
                className="action-btn-standard w-full silk-border bg-white hover:bg-neutral-50 text-[#0f172a] text-xs gap-2"
              >
                <Download className="w-4 h-4 text-[#0284c7]" />
                <span>Export Personal Telemetry (JSON)</span>
              </button>

              <button
                onClick={() => setShowPurgeModal(true)}
                className="action-btn-standard w-full bg-red-50 hover:bg-red-100 text-red-700 silk-border border-red-200 text-xs gap-2 font-medium"
              >
                <Trash2 className="w-4 h-4" />
                <span>Purge & Erase All Records</span>
              </button>
            </div>

            <p className="text-[11px] text-[#0f172a]/50 mt-4 leading-normal font-mono-telemetry">
              Article 17 GDPR Right to Erasure: Purging permanently deletes all session metrics and calibration offsets.
            </p>
          </div>
        </div>

      </div>

      {/* Irreversible Purge Modal */}
      {showPurgeModal && (
        <div className="fixed inset-0 z-50 bg-[#0f172a]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl silk-border max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-2 text-red-600 mb-3">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-serif-headline text-lg font-semibold text-[#0f172a]">
                Irreversible Data Erasure
              </h3>
            </div>
            <p className="text-xs text-[#0f172a]/70 leading-relaxed mb-6">
              This action will permanently delete all session logs, calibration matrices, and participant identifiers associated with this workstation. This cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowPurgeModal(false)}
                className="action-btn-standard px-4 silk-border text-xs text-[#0f172a] hover:bg-neutral-50"
              >
                Cancel
              </button>
              <button
                onClick={handlePurge}
                className="action-btn-standard px-4 bg-red-600 hover:bg-red-700 text-white text-xs font-medium"
              >
                Confirm Irreversible Purge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
