import { useState } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import type { MissionParams, SimPhase } from '../types/simulation';

interface ControlPanelProps {
  mission: MissionParams;
  accel: number;
  onAccelChange: (value: number) => void;
  phase: SimPhase;
  onStart: () => void;
}

export function ControlPanel({
  mission,
  accel,
  onAccelChange,
  phase,
  onStart,
}: ControlPanelProps) {
  const [showHint, setShowHint] = useState(false);
  const isRunning = phase === 'chasing' || phase === 'dropping';

  return (
    <aside className="bg-surface border border-border rounded-panel p-4 sm:p-5 flex flex-col gap-5 shadow-xs">
      {/* Mission Data */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
          Data Misi
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2 text-xs">
          <div className="bg-surface-muted rounded-control px-3 py-2 flex justify-between items-center">
            <span className="text-ink-muted">Jarak Δx₀</span>
            <span className="font-mono font-semibold tabular-nums">{mission.dx0} m</span>
          </div>
          <div className="bg-surface-muted rounded-control px-3 py-2 flex justify-between items-center">
            <span className="text-ink-muted">Tinggi h</span>
            <span className="font-mono font-semibold tabular-nums">{mission.height} m</span>
          </div>
          <div className="bg-surface-muted rounded-control px-3 py-2 flex justify-between items-center">
            <span className="text-ink-muted">v₀ = vₘ</span>
            <span className="font-mono font-semibold tabular-nums">{mission.v0} m/s</span>
          </div>
          <div className="bg-surface-muted rounded-control px-3 py-2 flex justify-between items-center">
            <span className="text-ink-muted">t lepas</span>
            <span className="font-mono font-semibold tabular-nums">{mission.tDrop} s</span>
          </div>
          <div className="bg-surface-muted rounded-control px-3 py-2 flex justify-between items-center col-span-2 sm:col-span-1 lg:col-span-2">
            <span className="text-ink-muted">Gravitasi g</span>
            <span className="font-mono font-semibold tabular-nums">{mission.gravity} m/s²</span>
          </div>
        </div>
      </div>

      {/* Acceleration Slider (Integer Only) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label htmlFor="accel-slider" className="text-sm font-semibold text-ink">
            Percepatan Helikopter (a)
          </label>
          <span className="text-sm font-mono font-bold tabular-nums text-primary">
            {accel.toFixed(1)} m/s²
          </span>
        </div>

        <input
          id="accel-slider"
          type="range"
          min="0"
          max="10"
          step="0.1"
          disabled={isRunning}
          value={accel}
          onChange={(e) => onAccelChange(Math.round(Number.parseFloat(e.target.value) * 10) / 10)}
          className="w-full accent-primary cursor-pointer disabled:opacity-50"
        />
      </div>

      {/* Actions */}
      <button
        type="button"
        onClick={onStart}
        disabled={isRunning}
        className="w-full min-h-[44px] bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm rounded-control px-4 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Play className="w-4 h-4" />
        <span>Start</span>
      </button>

      {/* Collapsible Formula Helper */}
      <div className="border-t border-border pt-3">
        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          className="w-full flex items-center justify-between text-xs font-semibold text-ink-muted hover:text-ink cursor-pointer"
        >
          <span>Bantuan Rumus</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${showHint ? 'rotate-180' : ''}`}
          />
        </button>

        {showHint && (
          <div className="mt-2.5 space-y-1.5 text-xs text-ink-muted bg-surface-muted rounded-control p-3 font-mono leading-relaxed">
            <p>1. h = 1/2gt₂²</p>
            <p>2. x_mobil = Δx₀ + v₀(t₁ + t₂)</p>
            <p>3. x_heli = v₀t₁ + 1/2at₁², v_heli = v₀ + at₁</p>
            <p>4. x_bom = x_heli + v_heli t₂</p>
            <p>5. x_bom = x_mobil</p>
            <p className="font-sans text-[11px] pt-1 opacity-80">
              t₁: waktu kejar (t lepas), t₂: waktu jatuh bom
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
