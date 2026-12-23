import React, { useEffect, useRef, useState } from 'react';
import { Sliders, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import {
  API_BASE,
  EEG_CHANNELS,
  MOTOR_INTENTS,
  WS_TELEMETRY_URL,
  generateClientSimulatedSample,
  type EEGChannel,
  type MotorIntent,
} from '../../data/neurokeyData';
import { StatusBadge } from '../ui/StatusBadge';

interface SignalLabViewProps {
  isStreaming: boolean;
  currentIntent: MotorIntent;
  onSelectIntent: (intent: MotorIntent) => void;
  backendOnline: boolean;
}

interface PredictionSnap {
  predicted_label: string;
  confidence: number;
  entropy: number;
  abstain: boolean;
  signal_quality_ok: boolean;
}

const MAX_BUFFER = 250; // 1 second @ 250 Hz

export const SignalLabView: React.FC<SignalLabViewProps> = ({
  isStreaming,
  currentIntent,
  onSelectIntent,
  backendOnline,
}) => {
  const [selectedChannels, setSelectedChannels] = useState<EEGChannel[]>([...EEG_CHANNELS]);
  const [scaleUv, setScaleUv] = useState(120);
  const [artifacts, setArtifacts] = useState(true);
  const [dropouts, setDropouts] = useState(false);
  const [windowOffset, setWindowOffset] = useState(100); // 4D-style time scrubber (0..100%)
  const [wsConnected, setWsConnected] = useState(false);
  const [prediction, setPrediction] = useState<PredictionSnap>({
    predicted_label: 'LEFT_HAND',
    confidence: 0.89,
    entropy: 0.51,
    abstain: false,
    signal_quality_ok: true,
  });

  const bufferRef = useRef<Record<EEGChannel, number[]>>(
    Object.fromEntries(EEG_CHANNELS.map((c) => [c, Array(MAX_BUFFER).fill(0)])) as Record<
      EEGChannel,
      number[]
    >,
  );
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef(0);

  // Sync intent override to backend when online
  const handleIntentChange = (intent: MotorIntent) => {
    onSelectIntent(intent);
    if (backendOnline) {
      fetch(`${API_BASE}/api/signal/intent-override?intent=${intent}`, { method: 'POST' }).catch(
        () => {},
      );
    }
  };

  const handleFaultToggle = (nextDropouts: boolean, nextArtifacts: boolean) => {
    setDropouts(nextDropouts);
    setArtifacts(nextArtifacts);
    if (backendOnline) {
      fetch(
        `${API_BASE}/api/signal/fault-injection?dropouts=${nextDropouts}&artifacts=${nextArtifacts}`,
        { method: 'POST' },
      ).catch(() => {});
    }
  };

  // WebSocket live telemetry + deterministic fallback
  useEffect(() => {
    if (!isStreaming) return;
    let ws: WebSocket | null = null;
    let fallbackTimer: number | null = null;

    const pushChunk = (data: Record<EEGChannel, number[]>) => {
      EEG_CHANNELS.forEach((ch) => {
        const next = [...bufferRef.current[ch], ...(data[ch] || [])];
        bufferRef.current[ch] = next.slice(-MAX_BUFFER);
      });
    };

    const startFallback = () => {
      if (fallbackTimer !== null) return;
      fallbackTimer = window.setInterval(() => {
        timeRef.current += 0.2;
        if (dropouts && Math.random() < 0.12) {
          const empty = Object.fromEntries(
            EEG_CHANNELS.map((c) => [c, Array(50).fill(0)]),
          ) as Record<EEGChannel, number[]>;
          pushChunk(empty);
          setPrediction({
            predicted_label: 'ABSTAIN / UNCERTAIN',
            confidence: 0.34,
            entropy: 1.82,
            abstain: true,
            signal_quality_ok: false,
          });
          return;
        }
        pushChunk(generateClientSimulatedSample(timeRef.current, currentIntent, artifacts));
        const conf = artifacts ? 0.84 : 0.93;
        setPrediction({
          predicted_label: currentIntent === 'REST' ? 'REST' : currentIntent,
          confidence: conf,
          entropy: artifacts ? 0.62 : 0.34,
          abstain: false,
          signal_quality_ok: true,
        });
      }, 200);
    };

    if (backendOnline) {
      try {
        ws = new WebSocket(WS_TELEMETRY_URL);
        ws.onopen = () => setWsConnected(true);
        ws.onmessage = (evt) => {
          const msg = JSON.parse(evt.data);
          if (msg.type === 'TELEMETRY_FRAME' && msg.chunk?.data) {
            const mapped = {} as Record<EEGChannel, number[]>;
            msg.chunk.channels.forEach((ch: EEGChannel, idx: number) => {
              mapped[ch] = msg.chunk.data[idx];
            });
            pushChunk(mapped);
            if (msg.prediction) setPrediction(msg.prediction);
          }
        };
        ws.onerror = () => {
          setWsConnected(false);
          startFallback();
        };
        ws.onclose = () => {
          setWsConnected(false);
          startFallback();
        };
      } catch {
        startFallback();
      }
    } else {
      startFallback();
    }

    return () => {
      if (ws) ws.close();
      if (fallbackTimer !== null) window.clearInterval(fallbackTimer);
    };
  }, [isStreaming, currentIntent, artifacts, dropouts, backendOnline]);

  // Draw crisp dark oscilloscope on solid #101B2D surface
  useEffect(() => {
    let raf = 0;
    const draw = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const dpr = window.devicePixelRatio || 1;
          const rect = canvas.getBoundingClientRect();
          if (
            canvas.width !== Math.round(rect.width * dpr) ||
            canvas.height !== Math.round(rect.height * dpr)
          ) {
            canvas.width = Math.round(rect.width * dpr);
            canvas.height = Math.round(rect.height * dpr);
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          const w = rect.width;
          const h = rect.height;

          ctx.fillStyle = '#101B2D';
          ctx.fillRect(0, 0, w, h);

          // Graticule lines
          ctx.strokeStyle = 'rgba(216, 224, 229, 0.08)';
          ctx.lineWidth = 1;
          for (let gx = 0; gx <= 10; gx++) {
            const x = (gx / 10) * w;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
          }

          const active = selectedChannels.length > 0 ? selectedChannels : [...EEG_CHANNELS];
          const rowH = h / active.length;
          const viewSamples = Math.max(80, Math.round((MAX_BUFFER * Math.max(25, windowOffset)) / 100));

          active.forEach((ch, idx) => {
            const cy = rowH * idx + rowH / 2;
            ctx.strokeStyle = 'rgba(216, 224, 229, 0.1)';
            ctx.beginPath();
            ctx.moveTo(0, cy);
            ctx.lineTo(w, cy);
            ctx.stroke();

            // Channel label
            ctx.font = '600 11px "IBM Plex Mono", monospace';
            ctx.fillStyle = ch === 'C3' || ch === 'C4' ? '#3C9B91' : '#69B9C8';
            ctx.fillText(ch, 10, cy - rowH * 0.25 + 4);

            // Waveform trace
            const series = bufferRef.current[ch].slice(-viewSamples);
            ctx.beginPath();
            ctx.strokeStyle = ch === 'C3' || ch === 'C4' ? '#3C9B91' : '#69B9C8';
            ctx.lineWidth = 1.6;
            series.forEach((val, i) => {
              const x = 48 + ((w - 60) * i) / Math.max(1, series.length - 1);
              const y = cy - (val / scaleUv) * (rowH * 0.42);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.stroke();
          });
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [selectedChannels, scaleUv, windowOffset]);

  const toggleChannel = (ch: EEGChannel) => {
    setSelectedChannels((prev) =>
      prev.includes(ch) ? (prev.length > 1 ? prev.filter((c) => c !== ch) : prev) : [...prev, ch],
    );
  };

  return (
    <div className="space-y-6 text-[#F7F8F7]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#69B9C8]">
              Signal Laboratory · 10–20 Montage @ 250 Hz
            </span>
            <StatusBadge kind="SIMULATED" label={wsConnected ? 'WS SIMULATED' : 'LOCAL SIM'} dark />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-medium">
            Multi-Channel Waveform &amp; Quality Explorer
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {prediction.abstain ? (
            <StatusBadge kind="ABSTAIN" dark />
          ) : prediction.signal_quality_ok ? (
            <StatusBadge kind="GOOD" dark />
          ) : (
            <StatusBadge kind="POOR" dark />
          )}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="rounded-xl border border-[#D8E0E5]/15 bg-[#101B2D] p-4 grid gap-4 md:grid-cols-3">
        {/* Simulated Intent Override */}
        <div className="space-y-2">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#69B9C8]">
            Simulated Motor-Imagery State
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MOTOR_INTENTS.map((intent) => (
              <button
                key={intent}
                type="button"
                onClick={() => handleIntentChange(intent)}
                className={`rounded border px-2.5 py-1 text-[11px] font-mono-tech transition-colors ${
                  currentIntent === intent
                    ? 'border-[#3C9B91] bg-[#3C9B91] text-white'
                    : 'border-[#D8E0E5]/20 bg-[#0B1320] text-[#D8E0E5] hover:border-[#69B9C8]'
                }`}
              >
                {intent}
              </button>
            ))}
          </div>
        </div>

        {/* Scale & 4D Time-Window Scrubber */}
        <div className="space-y-2">
          <div className="flex justify-between font-mono-tech text-[10px] uppercase tracking-wider text-[#69B9C8]">
            <span className="inline-flex items-center gap-1"><Sliders className="w-3 h-3" /> Scale / Window</span>
            <span>±{scaleUv} µV · {Math.round(windowOffset)}%</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-[10px] font-mono-tech text-[#D8E0E5]/75">
              Gain (µV)
              <input
                type="range"
                min={50}
                max={250}
                step={10}
                value={scaleUv}
                onChange={(e) => setScaleUv(Number(e.target.value))}
                className="w-full accent-[#3C9B91]"
              />
            </label>
            <label className="text-[10px] font-mono-tech text-[#D8E0E5]/75">
              Time Window
              <input
                type="range"
                min={25}
                max={100}
                step={5}
                value={windowOffset}
                onChange={(e) => setWindowOffset(Number(e.target.value))}
                className="w-full accent-[#69B9C8]"
              />
            </label>
          </div>
        </div>

        {/* Fault Injection */}
        <div className="space-y-2">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#69B9C8]">
            Artifact &amp; Fault Injection
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleFaultToggle(dropouts, !artifacts)}
              className={`rounded border px-2.5 py-1 text-[11px] font-mono-tech ${
                artifacts
                  ? 'border-[#D4A45F] bg-[#D4A45F]/20 text-[#F0D2A2]'
                  : 'border-[#D8E0E5]/20 bg-[#0B1320] text-[#D8E0E5]'
              }`}
            >
              Blink Artifacts: {artifacts ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => handleFaultToggle(!dropouts, artifacts)}
              className={`rounded border px-2.5 py-1 text-[11px] font-mono-tech ${
                dropouts
                  ? 'border-[#C96C72] bg-[#C96C72]/20 text-[#F1B6BA]'
                  : 'border-[#D8E0E5]/20 bg-[#0B1320] text-[#D8E0E5]'
              }`}
            >
              Dropouts: {dropouts ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </div>

      {/* Oscilloscope Canvas (Clean solid #101B2D surface) */}
      <div className="rounded-xl border border-[#D8E0E5]/20 bg-[#101B2D] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8E0E5]/15 px-4 py-2.5 bg-[#0B1320]/70">
          <div className="flex flex-wrap gap-1.5">
            {EEG_CHANNELS.map((ch) => {
              const on = selectedChannels.includes(ch);
              return (
                <button
                  key={ch}
                  type="button"
                  onClick={() => toggleChannel(ch)}
                  className={`rounded px-2 py-0.5 font-mono-tech text-[11px] border transition-colors ${
                    on
                      ? 'border-[#3C9B91] bg-[#3C9B91]/20 text-[#96DED6]'
                      : 'border-[#D8E0E5]/15 text-[#D8E0E5]/45'
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </div>
          <span className="font-mono-tech text-[10px] text-[#D8E0E5]/65">
            Notch 50 Hz · Butterworth 0.5–40 Hz · 250 Hz
          </span>
        </div>
        <canvas
          ref={canvasRef}
          className="w-full h-[430px] block"
          role="img"
          aria-label="Simulated 8-channel EEG oscilloscope display"
        />
      </div>

      {/* Live Inference Telemetry Footer */}
      <div className="grid sm:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#D8E0E5]/15 bg-[#101B2D] p-4">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#69B9C8]">
            Predicted State
          </div>
          <div className="font-mono-tech text-base font-semibold mt-1 text-[#F7F8F7]">
            {prediction.predicted_label}
          </div>
        </div>
        <div className="rounded-xl border border-[#D8E0E5]/15 bg-[#101B2D] p-4">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#69B9C8]">
            Confidence
          </div>
          <div className="font-mono-tech text-xl font-semibold mt-1 text-[#F7F8F7]">
            {(prediction.confidence * 100).toFixed(1)}%
          </div>
        </div>
        <div className="rounded-xl border border-[#D8E0E5]/15 bg-[#101B2D] p-4">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8277B5]">
            Shannon Entropy
          </div>
          <div className="font-mono-tech text-xl font-semibold mt-1 text-[#F7F8F7]">
            {prediction.entropy.toFixed(2)} bits
          </div>
        </div>
        <div className="rounded-xl border border-[#D8E0E5]/15 bg-[#101B2D] p-4 flex items-center gap-2">
          {prediction.abstain ? (
            <AlertTriangle className="w-5 h-5 text-[#D4A45F] shrink-0" />
          ) : prediction.signal_quality_ok ? (
            <CheckCircle2 className="w-5 h-5 text-[#8AA397] shrink-0" />
          ) : (
            <XCircle className="w-5 h-5 text-[#C96C72] shrink-0" />
          )}
          <div className="text-xs text-[#D8E0E5]">
            {prediction.abstain
              ? 'Dispatch suppressed by abstention gate.'
              : 'Signal meets quality threshold for task-bounded suggestion.'}
          </div>
        </div>
      </div>
    </div>
  );
};
