import { useEffect, useRef } from 'react';
import { BLAST_RADIUS, CAR_WIDTH } from '../lib/physics';
import type { MissionParams, SimSnapshot } from '../types/simulation';

interface SimulationCanvasProps {
  snapshot: SimSnapshot;
  mission: MissionParams;
}

const VIEW_WIDTH_METERS = 125;

export function SimulationCanvas({ snapshot, mission }: SimulationCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const draw = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const groundH = Math.max(28, h * 0.14);
      const skyH = h - groundH;

      const scaleX = w / VIEW_WIDTH_METERS;
      const maxAltitude = mission.height + 18;
      const scaleY = (skyH - 18) / maxAltitude;
      const toScreenX = (worldX: number) => (worldX - snapshot.cameraX) * scaleX;
      const toScreenY = (worldY: number) => skyH - worldY * scaleY;

      // Sky background
      ctx.fillStyle = '#eef2ec';
      ctx.fillRect(0, 0, w, skyH);

      // Cartesian grid (10m intervals)
      ctx.strokeStyle = '#d8ded4';
      ctx.lineWidth = 1;
      const startGridX = Math.floor(snapshot.cameraX / 10) * 10;
      const endGridX = snapshot.cameraX + VIEW_WIDTH_METERS + 10;

      ctx.beginPath();
      for (let gx = startGridX; gx <= endGridX; gx += 10) {
        const sx = toScreenX(gx);
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, skyH);
      }
      for (let gy = 10; gy <= maxAltitude; gy += 10) {
        const sy = toScreenY(gy);
        ctx.moveTo(0, sy);
        ctx.lineTo(w, sy);
      }
      ctx.stroke();

      // Ground
      ctx.fillStyle = '#3b4238';
      ctx.fillRect(0, skyH, w, groundH);

      // Distance labels on ground
      ctx.fillStyle = '#c8d0c4';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let gx = Math.floor(snapshot.cameraX / 20) * 20; gx <= endGridX; gx += 20) {
        const sx = toScreenX(gx);
        if (sx > 16 && sx < w - 16) {
          ctx.fillText(`${gx}m`, sx, skyH + 16);
        }
      }

      // Draw Jeep (target) at y = 0 scaled to CAR_WIDTH
      const carX = toScreenX(snapshot.xCar);
      const carY = toScreenY(0);
      drawJeep(ctx, carX, carY, CAR_WIDTH * scaleX);

      // Draw Bomb parabolic trail & dots
      if (snapshot.trail.length > 0) {
        ctx.save();
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        snapshot.trail.forEach((pt, idx) => {
          const px = toScreenX(pt.x);
          const py = toScreenY(pt.y);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.restore();

        // Motion dots
        ctx.fillStyle = '#d97706';
        snapshot.trail.forEach((pt, idx) => {
          if (idx % 3 === 0) {
            ctx.beginPath();
            ctx.arc(toScreenX(pt.x), toScreenY(pt.y), 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // Draw Bomb (when dropping or idle attached)
      if (snapshot.phase === 'dropping') {
        const bx = toScreenX(snapshot.xBomb);
        const by = toScreenY(snapshot.yBomb);
        ctx.fillStyle = '#181b18';
        ctx.beginPath();
        ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Blast ring on impact
      if (snapshot.phase === 'finished' && snapshot.result) {
        const bx = toScreenX(snapshot.xBomb);
        const by = toScreenY(0);
        const blastPx = BLAST_RADIUS * scaleX;
        ctx.fillStyle = snapshot.result.hit
          ? 'rgba(217, 119, 6, 0.25)'
          : 'rgba(220, 38, 38, 0.18)';
        ctx.beginPath();
        ctx.arc(bx, by, blastPx, Math.PI, 0);
        ctx.fill();

        ctx.strokeStyle = snapshot.result.hit ? '#d97706' : '#dc2626';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bx, by, blastPx, Math.PI, 0);
        ctx.stroke();
      }

      // Draw Helicopter + velocity vector
      const heliX = toScreenX(snapshot.xHeli);
      const heliY = toScreenY(mission.height);
      const rotorTime = snapshot.phase === 'idle' ? snapshot.xHeli / mission.v0 : snapshot.t;
      drawHelicopter(ctx, heliX, heliY, rotorTime);
      drawVector(ctx, heliX + 22, heliY, Math.min(52, 12 + snapshot.vHeli * 0.9), '#0f766e', `v ${snapshot.vHeli.toFixed(1)}`);
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(container);
    return () => observer.disconnect();
  }, [snapshot, mission]);

  const gap = snapshot.xCar - snapshot.xHeli;

  return (
    <div className="relative w-full h-[38dvh] min-h-[240px] md:h-auto md:aspect-video bg-surface border border-border rounded-panel overflow-hidden shadow-xs">
      <div ref={containerRef} className="w-full h-full">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Minimalist telemetry strip */}
      <div className="absolute top-2.5 left-2.5 flex items-center gap-3 px-3 py-1.5 rounded-control bg-surface/90 backdrop-blur-xs border border-border text-xs font-mono tabular-nums text-ink">
        <span>t: {snapshot.t.toFixed(2)}s</span>
        <span className="text-border">|</span>
        <span className="text-vector-v">v: {snapshot.vHeli.toFixed(1)} m/s</span>
        <span className="text-border hidden sm:inline">|</span>
        <span className="hidden sm:inline text-ink-muted">Δx: {gap.toFixed(1)} m</span>
      </div>
    </div>
  );
}

function drawHelicopter(ctx: CanvasRenderingContext2D, x: number, y: number, t: number) {
  ctx.save();
  ctx.translate(x, y);

  // Tail boom
  ctx.fillStyle = '#2f5d50';
  ctx.fillRect(-26, -3, 18, 4);
  ctx.fillRect(-28, -9, 3, 8);

  // Cabin
  ctx.beginPath();
  ctx.roundRect(-10, -8, 26, 14, 5);
  ctx.fill();

  // Cockpit window
  ctx.fillStyle = '#d8ded4';
  ctx.beginPath();
  ctx.roundRect(6, -6, 8, 6, 2);
  ctx.fill();

  // Skids
  ctx.strokeStyle = '#181b18';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-7, 6);
  ctx.lineTo(-9, 10);
  ctx.moveTo(8, 6);
  ctx.lineTo(10, 10);
  ctx.moveTo(-12, 10);
  ctx.lineTo(14, 10);
  ctx.stroke();

  // Rotor mast & spinning blades
  ctx.beginPath();
  ctx.moveTo(2, -8);
  ctx.lineTo(2, -13);
  ctx.stroke();

  const bladeHalf = 14 + Math.sin(t * 28) * 10;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(2 - bladeHalf, -13);
  ctx.lineTo(2 + bladeHalf, -13);
  ctx.stroke();

  ctx.restore();
}

function drawJeep(ctx: CanvasRenderingContext2D, x: number, y: number, widthPx: number) {
  ctx.save();
  ctx.translate(x, y);
  const scale = widthPx / 32;
  ctx.scale(scale, scale);

  // Body
  ctx.fillStyle = '#4b5544';
  ctx.beginPath();
  ctx.roundRect(-16, -13, 32, 9, 2);
  ctx.fill();

  // Cabin top
  ctx.fillStyle = '#3b4238';
  ctx.beginPath();
  ctx.roundRect(-11, -19, 16, 7, 2);
  ctx.fill();

  // Wheels
  ctx.fillStyle = '#181b18';
  ctx.beginPath();
  ctx.arc(-9, -4, 4, 0, Math.PI * 2);
  ctx.arc(9, -4, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawVector(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  length: number,
  color: string,
  label: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + length, y);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x + length, y);
  ctx.lineTo(x + length - 5, y - 3.5);
  ctx.lineTo(x + length - 5, y + 3.5);
  ctx.closePath();
  ctx.fill();

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(label, x + length + 4, y + 3);
  ctx.restore();
}

