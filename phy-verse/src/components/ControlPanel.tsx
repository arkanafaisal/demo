import { useState } from 'react';
import { ChevronDown, Play, RotateCcw } from 'lucide-react';
import type { MissionParams, SimPhase, SimResult } from '../types/simulation';

interface ControlPanelProps {
  mission: MissionParams;
  accelInput: string;
  onAccelChange: (value: string) => void;
  phase: SimPhase;
  result: SimResult | null;
  onStart: () => void;
  onReset: () => void;
}

export function ControlPanel({
  mission,
  accelInput,
  onAccelChange,
  phase,
  result,
  onStart,
  onReset,
}: ControlPanelProps) {
  const [showHint, setShowHint] = useState(false);
  const isRunning = phase === 'chasing' || phase === 'dropping';
  const numericAccel = Number.parseFloat(accelInput);
  const sliderValue = Number.isFinite(numericAccel) ? Math.min(12, Math.max(0, numericAccel)) : 0;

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

      {/* Acceleration Input */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label htmlFor="accel-input" className="text-sm font-semibold text-ink">
            Percepatan Helikopter (a)
          </label>
          <span className="text-xs font-mono text-ink-muted">m/s²</span>
        </div>

        <input
          id="accel-input"
          type="number"
          inputMode="decimal"
          step="0.1"
          min="0"
          max="20"
          disabled={isRunning}
          value={accelInput}
          onChange={(e) => onAccelChange(e.target.value)}
          className="w-full bg-surface-muted border border-border rounded-control px-3.5 py-2.5 text-base font-mono font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary disabled:opacity-50"
          placeholder="0.0"
        />

        <input
          type="range"
          min="0"
          max="12"
          step="0.1"
          disabled={isRunning}
          value={sliderValue}
          onChange={(e) => onAccelChange(e.target.value)}
          className="w-full accent-primary cursor-pointer disabled:opacity-50"
          aria-label="Slider percepatan"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={onStart}
          disabled={isRunning || !Number.isFinite(numericAccel) || numericAccel < 0}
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

      {/* Impact Result */}
      {result && (
        <div
          className={`rounded-control border px-3.5 py-3 text-sm ${
            result.hitType === 'direct'
              ? 'bg-success/10 border-success/30 text-success'
              : result.hitType === 'splash'
                ? 'bg-accent/10 border-accent/30 text-accent'
                : 'bg-danger/10 border-danger/30 text-danger'
          }`}
        >
          <div className="flex items-center justify-between font-semibold">
            <span>
              {result.hitType === 'direct'
                ? 'Tepat Sasaran'
                : result.hitType === 'splash'
                  ? 'Hampir Tepat'
                  : 'Meleset'}
            </span>
            <span className="font-mono tabular-nums">{result.damage}%</span>
          </div>
          <p className="text-xs mt-1 opacity-90">
            {Math.abs(result.errorMeters) < 0.1
              ? 'Bom mendarat tepat di atas mobil.'
              : `Bom jatuh ${Math.abs(result.errorMeters).toFixed(1)} m di ${
                  result.errorMeters > 0 ? 'depan' : 'belakang'
                } mobil.`}
          </p>
        </div>
      )}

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

