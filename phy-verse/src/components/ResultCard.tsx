import { useEffect, useRef } from 'react';
import { RotateCcw, Shuffle } from 'lucide-react';
import type { SimResult } from '../types/simulation';

interface ResultCardProps {
  result: SimResult;
  onRetry: () => void;
  onNewMission: () => void;
}

export function ResultCard({ result, onRetry, onNewMission }: ResultCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(max-width: 1023px)').matches) {
      cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [result]);

  const toneClass =
    result.hitType === 'direct'
      ? 'bg-success/10 border-success/30 text-success'
      : result.hitType === 'splash'
        ? 'bg-accent/10 border-accent/30 text-accent'
        : 'bg-danger/10 border-danger/30 text-danger';

  const title =
    result.hitType === 'direct'
      ? 'Tepat Sasaran'
      : result.hitType === 'splash'
        ? 'Hampir Tepat'
        : 'Meleset';

  const detail =
    Math.abs(result.errorMeters) < 0.1
      ? 'Bom mendarat tepat di atas mobil.'
      : `Bom jatuh ${Math.abs(result.errorMeters).toFixed(1)} m di ${
          result.errorMeters > 0 ? 'depan' : 'belakang'
        } mobil.`;

  return (
    <div ref={cardRef} className={`rounded-panel border p-4 text-sm shadow-xs space-y-3 ${toneClass}`}>
      <div>
        <div className="flex items-center justify-between font-semibold">
          <span>{title}</span>
          <span className="font-mono tabular-nums">{result.damage}%</span>
        </div>
        <p className="text-xs mt-1 opacity-90">{detail}</p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onRetry}
          className="flex-1 min-h-[40px] bg-surface text-ink border border-border hover:bg-surface-muted font-semibold text-xs rounded-control px-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Retry</span>
        </button>
        <button
          type="button"
          onClick={onNewMission}
          className="flex-1 min-h-[40px] bg-surface text-ink border border-border hover:bg-surface-muted font-semibold text-xs rounded-control px-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>Soal Baru</span>
        </button>
      </div>
    </div>
  );
}
