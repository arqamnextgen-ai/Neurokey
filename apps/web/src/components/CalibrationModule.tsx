import React, { useState, useEffect } from 'react';
import { Sliders, Play, RotateCcw, CheckCircle, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

export const CalibrationModule: React.FC = () => {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentTrial, setCurrentTrial] = useState<number>(0);
  const [countdown, setCountdown] = useState<number>(4);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const trials = [
    { id: 0, task: 'REST', instruction: 'Keep eyes comfortably open. Relax facial and jaw muscles.' },
    { id: 1, task: 'LEFT_HAND', instruction: 'Imagine clenching your left fist repeatedly without physical motion.' },
    { id: 2, task: 'RIGHT_HAND', instruction: 'Imagine clenching your right fist repeatedly without physical motion.' },
    { id: 3, task: 'FEET', instruction: 'Imagine tapping both feet alternately in a rhythm.' },
    { id: 4, task: 'REST', instruction: 'Maintain quiet baseline rest.' },
    { id: 5, task: 'LEFT_HAND', instruction: 'Motor imagery trial 2: Left hand kinesthetic mental rehearsal.' },
    { id: 6, task: 'RIGHT_HAND', instruction: 'Motor imagery trial 2: Right hand kinesthetic mental rehearsal.' },
    { id: 7, task: 'FEET', instruction: 'Motor imagery trial 2: Feet kinesthetic mental rehearsal.' },
    { id: 8, task: 'REST', instruction: 'Final baseline rest epoch.' },
    { id: 9, task: 'LEFT_HAND', instruction: 'Final validation run: Left hand.' },
    { id: 10, task: 'RIGHT_HAND', instruction: 'Final validation run: Right hand.' },
    { id: 11, task: 'FEET', instruction: 'Final validation run: Feet.' }
  ];

  useEffect(() => {
    let timer: number;
    if (isRunning && !isCompleted) {
      timer = window.setInterval(() => {
        setCountdown((c) => {
          if (c <= 1) {
            // Next trial
            setCurrentTrial((prev) => {
              if (prev + 1 >= trials.length) {
                setIsCompleted(true);
                setIsRunning(false);
                return prev;
              }
              return prev + 1;
            });
            return 4;
          }
          return c - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning, isCompleted, trials.length]);

  const handleStart = () => {
    setIsCompleted(false);
    setCurrentTrial(0);
    setCountdown(4);
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsCompleted(false);
    setCurrentTrial(0);
    setCountdown(4);
  };

  const activeTask = trials[currentTrial];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">Guided Calibration & Personalization</h2>
            <span className="text-[10px] font-mono-telemetry bg-[#0284c7]/10 text-[#0284c7] px-2 py-0.5 rounded font-semibold">
              PHASE 14 PROTOCOL
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            Records participant-specific mu/beta desynchronization baselines to calibrate personal abstention thresholds.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="action-btn-standard px-3.5 silk-border bg-white hover:bg-neutral-50 text-xs text-[#0f172a] gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#0f172a]/60" />
            <span>Reset Protocol</span>
          </button>

          {!isRunning && !isCompleted && (
            <button
              onClick={handleStart}
              className="action-btn-standard px-4 bg-[#8b0000] hover:bg-[#700000] text-white text-xs gap-1.5 font-medium shadow-xs"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Begin Calibration</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Interactive Cue Display (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl silk-border p-8 shadow-2xs text-center relative overflow-hidden">
            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-[#0f172a]/5 rounded-full overflow-hidden mb-6">
              <div 
                className="h-full bg-[#8b0000] transition-all duration-300"
                style={{ width: `${((currentTrial + (isCompleted ? 1 : 0)) / trials.length) * 100}%` }}
              />
            </div>

            {isCompleted ? (
              <div className="py-8">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-serif-headline text-3xl font-semibold text-[#0f172a] mb-2">
                  Calibration Successfully Completed
                </h3>
                <p className="text-xs text-[#0f172a]/70 max-w-md mx-auto mb-6">
                  Participant baseline weights extracted. Personalized abstention threshold calibrated to <strong>74.5%</strong>. Model version updated.
                </p>
                <button
                  onClick={handleStart}
                  className="action-btn-standard px-5 bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-medium"
                >
                  Run Re-Calibration
                </button>
              </div>
            ) : isRunning ? (
              <div className="py-8">
                <div className="text-xs uppercase font-mono-telemetry tracking-widest text-[#0284c7] font-semibold mb-2">
                  Trial {currentTrial + 1} of {trials.length} &bull; RECORDING EPOCH
                </div>

                <div className="font-serif-headline text-5xl font-semibold text-[#8b0000] mb-4 tracking-tight">
                  {activeTask.task.replace('_', ' ')}
                </div>

                <p className="text-sm text-[#0f172a]/80 max-w-lg mx-auto mb-8 font-sans">
                  {activeTask.instruction}
                </p>

                {/* Countdown Dial */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full silk-border bg-[#fbfbf9] text-3xl font-mono-telemetry font-bold text-[#0f172a] shadow-xs">
                  {countdown}s
                </div>
              </div>
            ) : (
              <div className="py-12">
                <Sliders className="w-12 h-12 text-[#8b0000]/60 mx-auto mb-4" />
                <h3 className="font-serif-headline text-2xl font-semibold text-[#0f172a] mb-2">
                  Ready to Calibrate
                </h3>
                <p className="text-xs text-[#0f172a]/70 max-w-md mx-auto mb-6">
                  12 guided 4-second trials. Please ensure a quiet room, seated posture, and relaxed facial muscles before starting.
                </p>
                <button
                  onClick={handleStart}
                  className="action-btn-standard px-6 bg-[#8b0000] hover:bg-[#700000] text-white text-xs font-medium shadow-xs"
                >
                  Start Guided Protocol
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Trial Queue & Calibration Metrics Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl silk-border p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-3 pb-2 silk-border-b">
              <span className="text-xs font-serif-headline font-semibold text-[#0f172a]">Protocol Schedule</span>
              <span className="text-[10px] font-mono-telemetry text-[#0f172a]/50">12 Trials</span>
            </div>

            <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
              {trials.map((t, idx) => {
                const isCurrent = idx === currentTrial && isRunning;
                const isDone = idx < currentTrial || isCompleted;
                return (
                  <div
                    key={t.id}
                    className={`flex items-center justify-between p-2 rounded text-xs font-mono-telemetry silk-border transition-all ${
                      isCurrent
                        ? 'bg-[#8b0000]/10 border-[#8b0000] font-bold text-[#8b0000]'
                        : isDone
                        ? 'bg-emerald-50/50 text-emerald-900 border-emerald-200'
                        : 'bg-[#fbfbf9] text-[#0f172a]/50'
                    }`}
                  >
                    <span>#{idx + 1} {t.task}</span>
                    <span>{isDone ? 'DONE' : isCurrent ? `${countdown}s` : 'WAIT'}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
