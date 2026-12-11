import { useState } from 'react';
import { ChevronDown, Play, RotateCcw, Shuffle } from 'lucide-react';
import type { MissionParams, SimPhase } from '../types/simulation';

interface ControlPanelProps {
  mission: MissionParams;
  accel: number;
  onAccelChange: (value: number) => void;
  phase: SimPhase;
  onStart: () => void;
  onReset: () => void;
  onNewMission: () => void;
}

export function ControlPanel({
  mission,
  accel,
  onAccelChange,
  phase,
  onStart,
  onReset,
  onNewMission,
}: ControlPanelProps) {
  const [showHint, setShowHint] = useState(false);
  const isRunning = phase === 'chasing' || phase === 'dropping';

  return (
    <aside className="bg-surface border border-border rounded-panel p-4 sm:p-5 flex flex-col gap-5 shadow-xs">
      {/* Mission Data */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Data Misi
          </h2>
          <button
            type="button"
            onClick={onNewMission}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Acak Soal</span>
          </button>
        </div>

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
            {accel} m/s²
          </span>
        </div>

        <input
          id="accel-slider"
          type="range"
          min="0"
          max="10"
          step="1"
          disabled={isRunning}
          value={accel}
          onChange={(e) => onAccelChange(Number.parseInt(e.target.value, 10))}
          className="w-full accent-primary cursor-pointer disabled:opacity-50"
        />

        <div className="flex justify-between text-[11px] font-mono text-ink-muted tabular-nums">
          <span>0</span>
          <span>5</span>
          <span>10 m/s²</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={onStart}
          disabled={isRunning}
          className="flex-1 min-h-[44px] bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm rounded-control px-4 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play className="w-4 h-4" />
          <span>Start</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="min-h-[44px] bg-surface-muted hover:bg-border/60 text-ink font-semibold text-sm rounded-control px-4 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          aria-label="Reset simulasi"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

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
          <div className="mt-2.5 space-y-2 text-xs text-ink-muted bg-surface-muted rounded-control p-3 font-mono leading-relaxed">
            <p>1. t_jatuh = √(2h / g)</p>
            <p>2. a = Δx₀ / (t_lepas × (0.5·t_lepas + t_jatuh))</p>
          </div>
        )}
      </div>
    </aside>
  );
}
