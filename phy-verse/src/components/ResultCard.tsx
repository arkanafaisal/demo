import { useEffect, useRef } from 'react';
import type { SimResult } from '../types/simulation';

interface ResultCardProps {
  result: SimResult;
}

export function ResultCard({ result }: ResultCardProps) {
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
    <div ref={cardRef} className={`rounded-panel border px-4 py-3.5 text-sm shadow-xs ${toneClass}`}>
      <div className="flex items-center justify-between font-semibold">
        <span>{title}</span>
        <span className="font-mono tabular-nums">{result.damage}%</span>
      </div>
      <p className="text-xs mt-1 opacity-90">{detail}</p>
    </div>
  );
}

