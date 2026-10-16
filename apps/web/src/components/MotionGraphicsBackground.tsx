import React, { useEffect, useRef } from 'react';

interface MotionGraphicsBackgroundProps {
  reducedMotion?: boolean;
}

export const MotionGraphicsBackground: React.FC<MotionGraphicsBackgroundProps> = ({ reducedMotion = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // 4D / 5D Neural Particle Field State
    // Dimensions: X, Y, Z (spatial), W (phase time), H (harmonic resonance)
    const particleCount = Math.min(65, Math.floor(width / 22));
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: (Math.random() - 0.5) * width * 1.2,
      y: (Math.random() - 0.5) * height * 1.2,
      z: Math.random() * 600 + 100,
      w: Math.random() * Math.PI * 2,
      harmonic: Math.random() * 2.5 + 0.5,
      colorType: Math.random() > 0.4 ? 'azure' : 'crimson',
      radius: Math.random() * 2.2 + 1.2,
    }));

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - width / 2) * 0.05;
      mouseY = (e.clientY - height / 2) * 0.05;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let t = 0;

    const render = () => {
      t += 0.012;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle Radial Burgundy-Azure Color Diffusion Background
      const radialGradient = ctx.createRadialGradient(
        width / 2 + mouseX * 2,
        height * 0.38 + mouseY * 2,
        50,
        width / 2,
        height * 0.45,
        width * 0.65
      );
      radialGradient.addColorStop(0, 'rgba(139, 0, 0, 0.065)');
      radialGradient.addColorStop(0.35, 'rgba(2, 132, 199, 0.045)');
      radialGradient.addColorStop(0.7, 'rgba(251, 251, 249, 0.0)');
      radialGradient.addColorStop(1, 'rgba(251, 251, 249, 0.0)');

      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, width, height);

      // 2. 4D Synaptic Ribbon Waveform (AfterEffects Ribbon Flow)
      ctx.save();
      ctx.lineWidth = 1.2;
      for (let ribbon = 0; ribbon < 3; ribbon++) {
        ctx.beginPath();
        const ribbonOffset = ribbon * 1.8;
        const color = ribbon === 0 ? 'rgba(139, 0, 0, 0.12)' : 'rgba(2, 132, 199, 0.1)';
        ctx.strokeStyle = color;

        for (let x = 0; x <= width; x += 18) {
          // 4D composite sinusoidal wave representing synchronous cortical oscillations
          const y =
            height * 0.38 +
            Math.sin(x * 0.003 + t * 0.8 + ribbonOffset) * 45 +
            Math.cos(x * 0.007 - t * 0.5 + ribbonOffset) * 25 +
            Math.sin(x * 0.015 + t * 1.2) * 12;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // 3. 5D Spatial Particle Mesh (Projected 3D + Phase Rotation)
      const projectedPoints: { x: number; y: number; z: number; color: string; r: number }[] = [];

      particles.forEach((p) => {
        // Rotate in 4D space
        p.w += 0.008 * p.harmonic;
        const rotX = p.x * Math.cos(t * 0.1) - p.z * Math.sin(t * 0.1) + mouseX;
        const rotZ = p.x * Math.sin(t * 0.1) + p.z * Math.cos(t * 0.1);
        const rotY = p.y + Math.sin(p.w) * 18 + mouseY;

        // Perspective projection
        const fov = 400;
        const depth = rotZ + 500;
        if (depth > 20) {
          const scale = fov / depth;
          const projX = width / 2 + rotX * scale;
          const projY = height * 0.42 + rotY * scale;

          if (projX >= 0 && projX <= width && projY >= 0 && projY <= height) {
            const colorStr =
              p.colorType === 'crimson'
                ? `rgba(139, 0, 0, ${Math.min(0.65, 0.15 + scale * 0.45)})`
                : `rgba(2, 132, 199, ${Math.min(0.7, 0.2 + scale * 0.5)})`;

            projectedPoints.push({
              x: projX,
              y: projY,
              z: depth,
              color: colorStr,
              r: p.radius * scale,
            });
          }
        }
      });

      // Draw Synaptic Connectors between proximate nodes
      ctx.save();
      for (let i = 0; i < projectedPoints.length; i++) {
        for (let j = i + 1; j < projectedPoints.length; j++) {
          const p1 = projectedPoints[i];
          const p2 = projectedPoints[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.14;
            ctx.strokeStyle = `rgba(15, 23, 42, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw Synaptic Nodes with Subtle Aura Glow
      projectedPoints.forEach((pt) => {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(1, pt.r), 0, Math.PI * 2);
        ctx.fill();

        // Glow ring for high-harmonic nodes
        if (pt.r > 2.0) {
          ctx.strokeStyle = pt.color;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * 2.2, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Background Video Layer with Astropic Color Grading & Blend Mode */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-[0.045] mix-blend-multiply filter contrast-125"
        poster="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect fill='%23fbfbf9' width='100' height='100'/></svg>"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-with-graphs-and-data-31913-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* 4D/5D Kinetic Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Editorial Vignette & Silk Hairline Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#fbfbf9]/40 to-[#fbfbf9] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.025]" />
    </div>
  );
};
