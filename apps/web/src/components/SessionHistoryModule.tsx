import React, { useState } from 'react';
import { History, Download, Trash2, Search, Filter, CheckCircle2, Calendar, Clock } from 'lucide-react';

export const SessionHistoryModule: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sessions, setSessions] = useState([
    { id: 'ses-live-001', date: '2026-10-16 14:10:00', duration: '18m 42s', trials: 45, meanSnr: 18.4, model: 'v1.0.0-rf', status: 'ACTIVE' },
    { id: 'ses-calib-003', date: '2026-10-16 13:20:00', duration: '08m 15s', trials: 12, meanSnr: 19.1, model: 'v1.0.0-rf', status: 'COMPLETED' },
    { id: 'ses-eval-002', date: '2026-10-15 16:45:00', duration: '32m 10s', trials: 80, meanSnr: 17.8, model: 'v0.9.4-svm', status: 'ARCHIVED' },
    { id: 'ses-eval-001', date: '2026-10-15 11:05:00', duration: '15m 00s', trials: 30, meanSnr: 18.2, model: 'v0.9.4-svm', status: 'ARCHIVED' }
  ]);

  const filteredSessions = sessions.filter(s => 
    s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  const handleExportSession = (id: string) => {
    const s = sessions.find(item => item.id === id);
    const blob = new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${id}_metadata.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">Historical Session Explorer</h2>
            <span className="text-[10px] font-mono-telemetry bg-[#0284c7]/10 text-[#0284c7] px-2 py-0.5 rounded font-semibold">
              PHASE 8 RECORDS
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            Searchable session index with duration, signal quality, model versions, and one-click portability.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#0f172a]/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search session ID or model..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-1.5 rounded-lg silk-border bg-white text-xs font-mono-telemetry text-[#0f172a] focus:outline-none focus:ring-1 focus:ring-[#8b0000] w-64 shadow-2xs"
          />
        </div>
      </div>

      {/* Session Table Card */}
      <div className="bg-white rounded-xl silk-border p-6 shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono-telemetry">
            <thead>
              <tr className="silk-border-b text-[#0f172a]/50">
                <th className="pb-3 font-normal">Session Identifier</th>
                <th className="pb-3 font-normal">Timestamp</th>
                <th className="pb-3 font-normal">Duration</th>
                <th className="pb-3 font-normal">Trials</th>
                <th className="pb-3 font-normal">Mean SNR</th>
                <th className="pb-3 font-normal">Model</th>
                <th className="pb-3 font-normal">Status</th>
                <th className="pb-3 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0f172a]/5">
              {filteredSessions.map((s) => (
                <tr key={s.id} className="hover:bg-[#fbfbf9]">
                  <td className="py-3 font-bold text-[#0f172a]">{s.id}</td>
                  <td className="py-3 text-[#0f172a]/70">{s.date}</td>
                  <td className="py-3 text-[#0f172a]/70">{s.duration}</td>
                  <td className="py-3 text-[#0f172a]/70">{s.trials}</td>
                  <td className="py-3 text-[#0284c7] font-semibold">{s.meanSnr} dB</td>
                  <td className="py-3 text-[#0f172a]/70">{s.model}</td>
                  <td className="py-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                      s.status === 'ACTIVE'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-[#0f172a]/10 text-[#0f172a]/70'
                    }`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleExportSession(s.id)}
                        className="p-1 rounded hover:bg-neutral-100 text-[#0284c7]"
                        title="Export Session Metadata"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="p-1 rounded hover:bg-neutral-100 text-red-600"
                        title="Delete Session"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
