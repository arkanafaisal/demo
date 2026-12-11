import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FORMULAS = [
  'h = 1/2gt₂²',
  'x_mobil = Δx₀ + v₀(t₁ + t₂)',
  'x_heli = v₀t₁ + 1/2at₁², v_heli = v₀ + at₁',
  'x_bom = x_heli + v_heli t₂',
  'x_bom = x_mobil',
];

export function FormulaHint() {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="bg-surface border border-border rounded-panel p-4 shadow-xs">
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
        <div className="mt-3 space-y-2.5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
            {FORMULAS.map((formula) => (
              <div
                key={formula}
                className="bg-surface-muted border border-border/60 rounded-control px-3 py-2 text-xs font-mono text-ink"
              >
                {formula}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-ink-muted">
            t₁: waktu kejar (t lepas), t₂: waktu jatuh bom
          </p>
        </div>
      )}
    </div>
  );
}
