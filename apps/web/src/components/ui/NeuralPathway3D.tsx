import React, { useEffect, useRef, useState } from 'react';
import { Move3d, Layers, Pause, Play } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface PathwayNode {
  id: string;
  label: string;
  layer: number;
  x: number;
  y: number;
  z: number;
  color: string;
  status: 'SIMULATED' | 'IMPLEMENTED' | 'EXPERIMENTAL' | 'PROPOSED';
  detail: string;
}

const NODES: PathwayNode[] = [
  // Layer 0: 10-20 Sensor Montage (Simulated)
  { id: 'F3', label: 'F3', layer: 0, x: -2.4, y: -0.9, z: -0.7, color: '#69B9C8', status: 'SIMULATED', detail: 'Frontal left electrode (theta & blink artifact proxy)' },
  { id: 'F4', label: 'F4', layer: 0, x: -2.4, y: -0.9, z: 0.7, color: '#69B9C8', status: 'SIMULATED', detail: 'Frontal right electrode (theta & blink artifact proxy)' },
  { id: 'C3', label: 'C3', layer: 0, x: -2.4, y: -0.1, z: -0.9, color: '#3C9B91', status: 'SIMULATED', detail: 'Sensorimotor left (contralateral mu ERD for RIGHT_HAND)' },
  { id: 'C4', label: 'C4', layer: 0, x: -2.4, y: -0.1, z: 0.9, color: '#3C9B91', status: 'SIMULATED', detail: 'Sensorimotor right (contralateral mu ERD for LEFT_HAND)' },
  { id: 'P3', label: 'P3', layer: 0, x: -2.4, y: 0.65, z: -0.7, color: '#69B9C8', status: 'SIMULATED', detail: 'Parietal left (alpha rhythm 8–13 Hz)' },
  { id: 'P4', label: 'P4', layer: 0, x: -2.4, y: 0.65, z: 0.7, color: '#69B9C8', status: 'SIMULATED', detail: 'Parietal right (alpha rhythm 8–13 Hz)' },
  { id: 'O1', label: 'O1', layer: 0, x: -2.4, y: 1.15, z: -0.45, color: '#8AA397', status: 'SIMULATED', detail: 'Occipital left (dominant alpha carrier)' },
  { id: 'O2', label: 'O2', layer: 0, x: -2.4, y: 1.15, z: 0.45, color: '#8AA397', status: 'SIMULATED', detail: 'Occipital right (dominant alpha carrier)' },
  // Layer 1: Acquisition & DSP
  { id: 'ACQ', label: 'Acquire', layer: 1, x: -1.1, y: -0.2, z: 0, color: '#3C9B91', status: 'IMPLEMENTED', detail: 'BaseEEGAdapter stream validation, impedance & SNR check' },
  { id: 'FLT', label: 'Filter', layer: 1, x: -1.1, y: 0.55, z: 0.35, color: '#69B9C8', status: 'IMPLEMENTED', detail: '50 Hz IIR notch (Q=30) + 4th-order Butterworth 0.5–40 Hz' },
  // Layer 2: Feature Extraction
  { id: 'PSD', label: 'Welch PSD', layer: 2, x: 0.2, y: 0.1, z: -0.25, color: '#69B9C8', status: 'IMPLEMENTED', detail: '32 relative bandpower features (Delta/Theta/Alpha/Beta)' },
  // Layer 3: Model & Entropy
  { id: 'RF', label: 'RF Model', layer: 3, x: 1.35, y: -0.35, z: 0.3, color: '#8277B5', status: 'IMPLEMENTED', detail: 'Random Forest baseline (v1.0.0) trained on synthetic data' },
  { id: 'ENT', label: 'Abstain', layer: 3, x: 1.35, y: 0.55, z: -0.3, color: '#D4A45F', status: 'IMPLEMENTED', detail: 'Shannon entropy + threshold (<0.65) suppresses action' },
  // Layer 4: Safe Action / Interaction
  { id: 'ACT', label: 'SafeGate', layer: 4, x: 2.45, y: -0.1, z: 0, color: '#3C9B91', status: 'IMPLEMENTED', detail: 'Allowlist + human approval required for consequential intents' },
  { id: 'HW', label: 'Ext. SDK', layer: 4, x: 2.45, y: 0.85, z: 0.55, color: '#D8E0E5', status: 'PROPOSED', detail: 'Proposed future physical EEG hardware & persistent database' },
];

const EDGES: [string, string][] = [
  ['F3', 'ACQ'], ['F4', 'ACQ'], ['C3', 'ACQ'], ['C4', 'ACQ'],
  ['P3', 'ACQ'], ['P4', 'ACQ'], ['O1', 'ACQ'], ['O2', 'ACQ'],
  ['ACQ', 'FLT'], ['FLT', 'PSD'], ['PSD', 'RF'], ['PSD', 'ENT'],
  ['RF', 'ENT'], ['RF', 'ACT'], ['ENT', 'ACT'], ['ACT', 'HW'],
];

interface NeuralPathway3DProps {
  reducedMotion: boolean;
  height?: number;
}

/**
 * Restrained interactive 3D architectural pathway visualisation.
 * Explicitly NOT a literal scan of a human brain.
 * Includes a 2D schematic fallback and full reduced-motion support.
 */
export const NeuralPathway3D: React.FC<NeuralPathway3DProps> = ({
  reducedMotion,
  height = 380,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<'3d' | '2d'>(reducedMotion ? '2d' : '3d');
  const [isPaused, setIsPaused] = useState(reducedMotion);
  const [selectedNode, setSelectedNode] = useState<PathwayNode>(NODES[11]); // RF Model
  const rotRef = useRef({ yaw: 0.35, pitch: -0.18, dragging: false, lastX: 0, lastY: 0 });
  const projectedRef = useRef<{ node: PathwayNode; sx: number; sy: number; r: number }[]>([]);

  useEffect(() => {
    if (reducedMotion) setIsPaused(true);
  }, [reducedMotion]);

  useEffect(() => {
    if (mode !== '3d') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      if (!isPaused && !rotRef.current.dragging) {
        rotRef.current.yaw += 0.0022;
      }
      if (!isPaused) phase += 0.015;

      const cosY = Math.cos(rotRef.current.yaw);
      const sinY = Math.sin(rotRef.current.yaw);
      const cosP = Math.cos(rotRef.current.pitch);
      const sinP = Math.sin(rotRef.current.pitch);

      const scale = Math.min(w, h) * 0.24;
      const project = (x: number, y: number, z: number) => {
        const rx = x * cosY - z * sinY;
        const rz1 = x * sinY + z * cosY;
        const ry = y * cosP - rz1 * sinP;
        const rz = y * sinP + rz1 * cosP;
        const dist = 6.2;
        const f = dist / (dist + rz);
        return { sx: w / 2 + rx * scale * f * 1.15, sy: h / 2 + ry * scale * f, f, rz };
      };

      const nodeMap = new Map<string, { node: PathwayNode; sx: number; sy: number; f: number; rz: number }>();
      NODES.forEach((n) => {
        const p = project(n.x, n.y, n.z);
        nodeMap.set(n.id, { node: n, ...p });
      });

      // Draw edges + subtle travelling signal pulse
      EDGES.forEach(([aId, bId], i) => {
        const a = nodeMap.get(aId);
        const b = nodeMap.get(bId);
        if (!a || !b) return;
        const isProposed = b.node.status === 'PROPOSED';
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = isProposed ? 'rgba(216,224,229,0.28)' : 'rgba(105,185,200,0.28)';
        ctx.lineWidth = isProposed ? 1 : 1.25;
        if (isProposed) ctx.setLineDash([4, 4]);
        ctx.stroke();

        if (!isPaused && !isProposed) {
          const t = (phase * 0.6 + i * 0.13) % 1;
          const px = a.sx + (b.sx - a.sx) * t;
          const py = a.sy + (b.sy - a.sy) * t;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = '#69B9C8';
          ctx.fill();
        }
        ctx.restore();
      });

      // Sort back-to-front
      const sorted = Array.from(nodeMap.values()).sort((a, b) => b.rz - a.rz);
      projectedRef.current = sorted.map((p) => ({
        node: p.node,
        sx: p.sx,
        sy: p.sy,
        r: Math.max(8, 12 * p.f),
      }));

      sorted.forEach(({ node, sx, sy, f }) => {
        const isSel = selectedNode.id === node.id;
        const rad = (isSel ? 10.5 : 7) * f;

        if (isSel) {
          ctx.beginPath();
          ctx.arc(sx, sy, rad + 6, 0, Math.PI * 2);
          ctx.strokeStyle = node.color;
          ctx.lineWidth = 1.4;
          ctx.globalAlpha = 0.7;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fillStyle = node.status === 'PROPOSED' ? '#16243A' : node.color;
        ctx.fill();
        ctx.strokeStyle = '#F7F8F7';
        ctx.lineWidth = isSel ? 2 : 1;
        ctx.stroke();

        ctx.font = `500 ${Math.max(10, Math.round(11 * f))}px "IBM Plex Mono", monospace`;
        ctx.fillStyle = isSel ? '#F7F8F7' : 'rgba(216,224,229,0.88)';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, sx, sy - rad - 6);
      });

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [mode, isPaused, selectedNode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    rotRef.current.dragging = true;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };
  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!rotRef.current.dragging) return;
    const dx = e.clientX - rotRef.current.lastX;
    const dy = e.clientY - rotRef.current.lastY;
    rotRef.current.yaw += dx * 0.008;
    rotRef.current.pitch = Math.max(-0.9, Math.min(0.9, rotRef.current.pitch + dy * 0.006));
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };
  const handlePointerUp = () => {
    rotRef.current.dragging = false;
  };
  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const hit = projectedRef.current.find((p) => Math.hypot(p.sx - x, p.sy - y) <= p.r + 8);
    if (hit) setSelectedNode(hit.node);
  };

  return (
    <div className="rounded-xl border border-[#D8E0E5]/15 bg-[#101B2D] text-[#F7F8F7] overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8E0E5]/15 px-4 py-3 bg-[#0B1320]/60">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#69B9C8]">
            Abstract Neural Architecture Pathway
          </p>
          <p className="text-xs text-[#D8E0E5]/75">
            Conceptual system flow — not a literal scan of a human brain. Drag to orbit or switch to 2D.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode(mode === '3d' ? '2d' : '3d')}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D8E0E5]/20 px-2.5 py-1.5 text-xs font-mono-tech text-[#F7F8F7] hover:border-[#3C9B91] transition-colors"
          >
            {mode === '3d' ? <Layers className="w-3.5 h-3.5" /> : <Move3d className="w-3.5 h-3.5" />}
            {mode === '3d' ? '2D Schematic' : '3D Pathway'}
          </button>
          {mode === '3d' && (
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#D8E0E5]/20 px-2.5 py-1.5 text-xs font-mono-tech text-[#F7F8F7] hover:border-[#3C9B91] transition-colors"
              aria-label={isPaused ? 'Resume animation' : 'Pause animation'}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              {isPaused ? 'Play' : 'Pause'}
            </button>
          )}
        </div>
      </div>

      {/* Viewport */}
      {mode === '3d' ? (
        <div className="relative nk-grid-dark" style={{ height }}>
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onClick={handleClick}
            className="w-full h-full cursor-grab active:cursor-grabbing block"
            role="img"
            aria-label="Interactive 3D architectural diagram of ASTROPIC NeuroKey signal processing layers"
          />
          <div className="pointer-events-none absolute left-4 bottom-3 flex flex-wrap gap-3 text-[10px] font-mono-tech text-[#D8E0E5]/70">
            <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#69B9C8]" /> 10-20 Montage (Sim)</span>
            <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#3C9B91]" /> DSP / SafeGate</span>
            <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#8277B5]" /> Model Layer</span>
            <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#D4A45F]" /> Abstention</span>
          </div>
        </div>
      ) : (
        <div className="p-5 grid sm:grid-cols-2 lg:grid-cols-5 gap-3 nk-grid-dark">
          {['01 · Sensors (Sim)', '02 · Acquisition', '03 · Welch PSD', '04 · Model & Abstain', '05 · SafeGate'].map((title, layer) => (
            <div key={title} className="rounded-lg border border-[#D8E0E5]/15 bg-[#16243A]/75 p-3 space-y-2">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#69B9C8]">{title}</div>
              <div className="flex flex-wrap gap-1.5">
                {NODES.filter((n) => n.layer === layer).map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedNode(n)}
                    className={`rounded border px-2 py-1 text-[11px] font-mono-tech transition-colors ${
                      selectedNode.id === n.id
                        ? 'border-[#3C9B91] bg-[#3C9B91]/25 text-[#F7F8F7]'
                        : 'border-[#D8E0E5]/20 bg-[#101B2D] text-[#D8E0E5] hover:border-[#69B9C8]'
                    }`}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Selected node details */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D8E0E5]/15 bg-[#16243A]/70 px-4 py-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-xs font-semibold text-[#F7F8F7]">{selectedNode.label}</span>
            <StatusBadge kind={selectedNode.status} dark />
          </div>
          <p className="text-xs text-[#D8E0E5]/85">{selectedNode.detail}</p>
        </div>
      </div>
    </div>
  );
};
