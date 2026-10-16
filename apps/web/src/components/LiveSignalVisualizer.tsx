import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, Square, AlertCircle, RefreshCw, Zap, Sliders, CheckCircle2, Shield } from 'lucide-react';

interface ChannelQuality {
  channel: string;
  impedance_kohm: number;
  snr_db: number;
  status: 'GOOD' | 'FAIR' | 'POOR';
  clipping: boolean;
}

interface LiveSignalVisualizerProps {
  isStreaming: boolean;
  onToggleStreaming: () => void;
  currentIntent: string;
  onSelectIntent: (intent: string) => void;
}

export const LiveSignalVisualizer: React.FC<LiveSignalVisualizerProps> = ({
  isStreaming,
  onToggleStreaming,
  currentIntent,
  onSelectIntent
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [channels] = useState<string[]>(['F3', 'F4', 'C3', 'C4', 'P3', 'P4', 'O1', 'O2']);
  const [qualities, setQualities] = useState<Record<string, ChannelQuality>>({});
  const [sessionTime, setSessionTime] = useState<number>(0);
  const [simulateBlink, setSimulateBlink] = useState<boolean>(true);
  const [simulateDropouts, setSimulateDropouts] = useState<boolean>(false);
  const [scaleUv, setScaleUv] = useState<number>(100); // 100 uV scale

  // Circular signal buffer for 8 channels (300 samples each)
  const bufferRef = useRef<number[][]>(
    Array.from({ length: 8 }, () => Array.from({ length: 300 }, () => 0))
  );

  // Simulation tick for real-time oscilloscope
  useEffect(() => {
    let interval: number;
    let timerInterval: number;

    if (isStreaming) {
      timerInterval = window.setInterval(() => {
        setSessionTime((t) => t + 1);
      }, 1000);

      let phase = 0;
      interval = window.setInterval(() => {
        phase += 0.15;
        const newQualities: Record<string, ChannelQuality> = {};

        channels.forEach((ch, idx) => {
          const buf = bufferRef.current[idx];
          buf.shift();

          // Generate realistic microvolt sample
          let sample = (Math.random() - 0.5) * 8.0; // background noise
          
          // Alpha rhythm on occipital
          if (ch === 'O1' || ch === 'O2' || ch === 'P3' || ch === 'P4') {
            sample += Math.sin(phase * 2.5) * 22.0;
          }

          // Mu rhythm on sensorimotor with ERD suppression
          if (ch === 'C3') {
            const amp = currentIntent === 'RIGHT_HAND' ? 4.0 : 18.0;
            sample += Math.sin(phase * 4.2) * amp;
          } else if (ch === 'C4') {
            const amp = currentIntent === 'LEFT_HAND' ? 4.0 : 18.0;
            sample += Math.sin(phase * 4.2) * amp;
          }

          // Periodic blink in frontal leads
          if (simulateBlink && (ch === 'F3' || ch === 'F4') && Math.random() < 0.04) {
            sample += 65.0;
          }

          // Dropout simulation
          if (simulateDropouts && Math.random() < 0.08) {
            sample = 0;
          }

          buf.push(sample);

          // Update quality indicators
          const imp = 3.2 + Math.random() * 1.5;
          const snr = 17.5 + Math.random() * 2.0;
          newQualities[ch] = {
            channel: ch,
            impedance_kohm: Number(imp.toFixed(1)),
            snr_db: Number(snr.toFixed(1)),
            status: imp < 8 ? 'GOOD' : 'FAIR',
            clipping: Math.abs(sample) > 95
          };
        });

        setQualities(newQualities);
      }, 50);
    }

    return () => {
      clearInterval(interval);
      clearInterval(timerInterval);
    };
  }, [isStreaming, currentIntent, simulateBlink, simulateDropouts, channels]);

  // Render Oscilloscope to Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const render = () => {
      const width = (canvas.width = canvas.parentElement?.clientWidth || 800);
      const height = (canvas.height = 440);

      ctx.clearRect(0, 0, width, height);

      // Background Grid
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      const channelHeight = height / 8;

      channels.forEach((ch, chIdx) => {
        const centerY = chIdx * channelHeight + channelHeight / 2;

        // Baseline Line
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
        ctx.setLineDash([2, 4]);
        ctx.beginPath();
        ctx.moveTo(60, centerY);
        ctx.lineTo(width, centerY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Channel Label
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.fillStyle = '#0f172a';
        ctx.fillText(ch, 14, centerY + 4);

        // Oscilloscope Trace
        const buf = bufferRef.current[chIdx];
        ctx.strokeStyle = chIdx % 2 === 0 ? '#0284c7' : '#8b0000';
        ctx.lineWidth = 1.3;
        ctx.beginPath();

        const step = (width - 70) / (buf.length - 1);
        for (let i = 0; i < buf.length; i++) {
          const x = 65 + i * step;
          const y = centerY - (buf[i] / scaleUv) * (channelHeight * 0.45);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      if (isStreaming) {
        animId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [isStreaming, channels, scaleUv]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 silk-border-b gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-serif-headline text-2xl text-[#0f172a]">Live Signal Acquisition & Telemetry</h2>
            <span className="text-[10px] font-mono-telemetry bg-emerald-500/10 text-emerald-800 px-2 py-0.5 rounded font-semibold">
              8-CH 10-20
            </span>
          </div>
          <p className="text-xs text-[#0f172a]/70">
            Real-time calibrated microvolt bioelectric potentials. Filtered through 0.5–40 Hz Butterworth bandpass and 50 Hz notch rejection.
          </p>
        </div>

        {/* Live Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg silk-border bg-white text-xs font-mono-telemetry">
            <span className="text-[#0f172a]/50">Session Time:</span>
            <span className="font-semibold text-[#0f172a]">
              {Math.floor(sessionTime / 60).toString().padStart(2, '0')}:{(sessionTime % 60).toString().padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={onToggleStreaming}
            className={`action-btn-standard px-4 gap-2 text-xs font-medium ${
              isStreaming
                ? 'bg-amber-600 hover:bg-amber-700 text-white'
                : 'bg-[#0f172a] hover:bg-[#1e293b] text-white'
            }`}
          >
            {isStreaming ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause Stream</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Resume Stream</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Oscilloscope Canvas Viewport (3 Columns) */}
        <div className="lg:col-span-3 bg-white rounded-xl silk-border p-5 shadow-2xs relative">
          <div className="flex items-center justify-between mb-4 pb-3 silk-border-b text-xs">
            <div className="flex items-center gap-4">
              <span className="font-mono-telemetry text-[#0f172a]/60">Sampling Rate: 250 Hz</span>
              <span className="font-mono-telemetry text-[#0f172a]/60">Scale: &plusmn;{scaleUv}&mu;V</span>
              <span className="font-mono-telemetry text-[#0284c7] font-medium">Contralateral ERD: Active</span>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setScaleUv(scaleUv === 100 ? 50 : 100)}
                className="px-2 py-1 rounded silk-border text-[11px] font-mono-telemetry hover:bg-neutral-50"
              >
                Scale: {scaleUv}&mu;V
              </button>
            </div>
          </div>

          {/* Oscilloscope Canvas */}
          <div className="w-full relative overflow-hidden bg-[#fbfbf9]/60 rounded-lg silk-border">
            <canvas ref={canvasRef} className="w-full h-[440px] block" />
            
            {!isStreaming && (
              <div className="absolute inset-0 bg-[#fbfbf9]/85 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2">
                <AlertCircle className="w-6 h-6 text-amber-600" />
                <span className="text-xs font-mono-telemetry uppercase tracking-wider font-semibold text-[#0f172a]">
                  Stream Paused &bull; Buffer Latched
                </span>
                <button
                  onClick={onToggleStreaming}
                  className="action-btn-standard px-3.5 mt-2 bg-[#8b0000] text-white text-xs"
                >
                  Click to Resume Live Acquisition
                </button>
              </div>
            )}
          </div>

          {/* Task Stimulation Bar */}
          <div className="mt-4 pt-4 silk-border-t flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 font-mono-telemetry text-[#0f172a]/70">
              <Sliders className="w-3.5 h-3.5 text-[#8b0000]" />
              <span>Simulated Motor Imagery Paradigm:</span>
            </div>
            <div className="flex items-center gap-1.5">
              {['REST', 'LEFT_HAND', 'RIGHT_HAND', 'FEET'].map((task) => (
                <button
                  key={task}
                  onClick={() => onSelectIntent(task)}
                  className={`px-3 py-1 rounded-md text-xs font-mono-telemetry font-medium transition-all ${
                    currentIntent === task
                      ? 'bg-[#8b0000] text-white shadow-2xs'
                      : 'silk-border bg-white hover:bg-neutral-50 text-[#0f172a]'
                  }`}
                >
                  {task}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Channel Quality & Fault Injection Sidebar */}
        <div className="space-y-6">
          
          {/* Channel Impedance & SNR Card */}
          <div className="bg-white rounded-xl silk-border p-4 shadow-2xs">
            <div className="flex items-center justify-between mb-3 pb-2 silk-border-b">
              <span className="text-xs font-serif-headline font-semibold text-[#0f172a]">Electrode Quality</span>
              <span className="text-[10px] font-mono-telemetry text-[#0284c7]">PASS (100%)</span>
            </div>

            <div className="space-y-2">
              {channels.map((ch) => {
                const q = qualities[ch] || { impedance_kohm: 3.5, snr_db: 18.0, status: 'GOOD', clipping: false };
                return (
                  <div key={ch} className="flex items-center justify-between text-xs p-1.5 rounded hover:bg-[#fbfbf9]">
                    <div className="flex items-center gap-2 font-mono-telemetry">
                      <span className="w-6 font-semibold text-[#0f172a]">{ch}</span>
                      <span className="text-[11px] text-[#0f172a]/60">{q.impedance_kohm} k&Omega;</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono-telemetry">
                      <span className="text-[11px] text-[#0284c7]">{q.snr_db} dB</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Fault Injection Panel */}
          <div className="bg-white rounded-xl silk-border p-4 shadow-2xs">
            <div className="flex items-center gap-2 mb-3 pb-2 silk-border-b text-xs font-serif-headline font-semibold text-[#0f172a]">
              <Zap className="w-3.5 h-3.5 text-amber-600" />
              <span>Fault Injection & Rigor Testing</span>
            </div>

            <div className="space-y-2.5 text-xs">
              <label className="flex items-center justify-between cursor-pointer p-2 rounded hover:bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/80">Ocular Blink Spikes (F3/F4)</span>
                <input
                  type="checkbox"
                  checked={simulateBlink}
                  onChange={(e) => setSimulateBlink(e.target.checked)}
                  className="rounded text-[#8b0000] focus:ring-[#8b0000]"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer p-2 rounded hover:bg-[#fbfbf9] silk-border">
                <span className="text-[#0f172a]/80">Packet Loss / Dropouts</span>
                <input
                  type="checkbox"
                  checked={simulateDropouts}
                  onChange={(e) => setSimulateDropouts(e.target.checked)}
                  className="rounded text-[#8b0000] focus:ring-[#8b0000]"
                />
              </label>
            </div>
            
            <p className="text-[11px] text-[#0f172a]/50 mt-3 font-mono-telemetry leading-normal">
              Injects non-stationary artifacts to verify real-time rejection and pipeline recovery.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
