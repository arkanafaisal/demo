import { useEffect, useRef, useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { SimulationCanvas } from './components/SimulationCanvas';
import { createInitialSnapshot, DEFAULT_MISSION, evaluateSimulation } from './lib/physics';
import type { SimSnapshot } from './types/simulation';

export default function App() {
  const mission = DEFAULT_MISSION;
  const [accelInput, setAccelInput] = useState('4');
  const [snapshot, setSnapshot] = useState<SimSnapshot>(() => createInitialSnapshot(mission));

  const rafRef = useRef<number | null>(null);
  const trailRef = useRef(snapshot.trail);

  const stopLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => stopLoop, []);

  const handleStart = () => {
    const accel = Number.parseFloat(accelInput);
    if (!Number.isFinite(accel) || accel < 0) return;

    stopLoop();
    trailRef.current = [];
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      const next = evaluateSimulation(elapsedSec, accel, mission, trailRef.current);
      trailRef.current = next.trail;
      setSnapshot(next);

      if (next.phase !== 'finished') {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const handleReset = () => {
    stopLoop();
    trailRef.current = [];
    setSnapshot(createInitialSnapshot(mission));
  };

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4">
        <header className="flex items-baseline justify-between">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-primary">PhyVerse</h1>
          <span className="text-xs font-mono text-ink-muted">GLBB · Heli Intercept</span>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4 items-start">
          <div className="sticky top-2 z-10 lg:static">
            <SimulationCanvas snapshot={snapshot} mission={mission} />
          </div>

          <ControlPanel
            mission={mission}
            accelInput={accelInput}
            onAccelChange={setAccelInput}
            phase={snapshot.phase}
            result={snapshot.result}
            onStart={handleStart}
            onReset={handleReset}
          />
        </main>
      </div>
    </div>
  );
}
