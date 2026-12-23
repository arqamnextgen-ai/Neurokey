import React, { useState } from 'react';
import { Play, StepForward, Square } from 'lucide-react';
import { API_BASE, MOTOR_INTENTS } from '../../data/neurokeyData';
import { StatusBadge } from '../ui/StatusBadge';

interface CalibrationLabViewProps {
  backendOnline: boolean;
}

export const CalibrationLabView: React.FC<CalibrationLabViewProps> = ({ backendOnline }) => {
  const totalTrials = 12;
  const [status, setStatus] = useState<'IDLE' | 'RUNNING' | 'COMPLETED' | 'CANCELLED'>('IDLE');
  const [trialIdx, setTrialIdx] = useState(0);

  const currentPrompt = MOTOR_INTENTS[trialIdx % MOTOR_INTENTS.length];

  const start = () => {
    setStatus('RUNNING');
    setTrialIdx(0);
    if (backendOnline) {
      fetch(`${API_BASE}/api/calibration/start`, { method: 'POST' }).catch(() => {});
    }
  };

  const advance = () => {
    if (backendOnline) {
      fetch(`${API_BASE}/api/calibration/advance`, { method: 'POST' }).catch(() => {});
    }
    if (trialIdx + 1 >= totalTrials) {
      setStatus('COMPLETED');
    } else {
      setTrialIdx((i) => i + 1);
    }
  };

  const cancel = () => {
    setStatus('CANCELLED');
    if (backendOnline) {
      fetch(`${API_BASE}/api/calibration/cancel`, { method: 'POST' }).catch(() => {});
    }
  };

  const progressPct =
    status === 'COMPLETED' ? 100 : status === 'RUNNING' ? Math.round((trialIdx / totalTrials) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#3C9B91]">
            Guided Calibration Protocol
          </span>
          <StatusBadge kind="SIMULATED" label="12-TRIAL STATE MACHINE" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#101B2D]">
          Motor-Imagery Baseline Calibration
        </h1>
        <p className="text-sm text-[#303A46] max-w-2xl">
          3 repetitions × 4 cues (REST, LEFT_HAND, RIGHT_HAND, FEET). State transitions synchronize
          with <span className="font-mono-tech">/api/calibration/*</span> (in-memory session).
        </p>
      </div>

      <div className="rounded-xl border border-[#D8E0E5] bg-[#101B2D] text-[#F7F8F7] p-8 text-center space-y-5">
        <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#69B9C8]">
          Status: {status} · Trial {status === 'RUNNING' ? trialIdx + 1 : status === 'COMPLETED' ? totalTrials : 0} / {totalTrials}
        </div>
        <div className="font-display text-4xl sm:text-5xl font-medium tracking-wide">
          {status === 'RUNNING' ? currentPrompt : status === 'COMPLETED' ? 'CALIBRATION COMPLETE' : 'READY TO BEGIN'}
        </div>
        <div className="max-w-md mx-auto h-2 rounded-full bg-[#D8E0E5]/15 overflow-hidden">
          <div
            className="h-full bg-[#3C9B91] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {status !== 'RUNNING' && (
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 rounded-md bg-[#3C9B91] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#32857C]"
            >
              <Play className="w-3.5 h-3.5" /> Start 12-Trial Calibration
            </button>
          )}
          {status === 'RUNNING' && (
            <>
              <button
                type="button"
                onClick={advance}
                className="inline-flex items-center gap-2 rounded-md bg-[#69B9C8] px-5 py-2.5 text-xs font-medium text-[#101B2D] hover:bg-[#57a8b7]"
              >
                <StepForward className="w-3.5 h-3.5" /> Complete &amp; Next Trial
              </button>
              <button
                type="button"
                onClick={cancel}
                className="inline-flex items-center gap-2 rounded-md border border-[#C96C72]/60 px-4 py-2.5 text-xs font-medium text-[#F1B6BA] hover:bg-[#C96C72]/15"
              >
                <Square className="w-3.5 h-3.5" /> Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
