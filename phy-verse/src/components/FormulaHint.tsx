import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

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
  );
}
