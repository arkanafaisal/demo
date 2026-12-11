import { useEffect, useRef, useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { ResultCard } from './components/ResultCard';
import { SimulationCanvas } from './components/SimulationCanvas';
import { createInitialSnapshot, DEFAULT_MISSION, evaluateIdle, evaluateSimulation } from './lib/physics';
import type { SimSnapshot } from './types/simulation';

export default function App() {
  const mission = DEFAULT_MISSION;
  const [accelInput, setAccelInput] = useState('0');
  const [snapshot, setSnapshot] = useState<SimSnapshot>(() => createInitialSnapshot(mission));

  const rafRef = useRef<number | null>(null);
  const trailRef = useRef(snapshot.trail);
  const idleStartRef = useRef<number>(performance.now());
  const snapshotXRef = useRef(0);

  const stopLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const startIdleLoop = (baseX = 0) => {
    stopLoop();
    idleStartRef.current = performance.now() - (baseX / mission.v0) * 1000;

    const tickIdle = (now: number) => {
      const idleSec = (now - idleStartRef.current) / 1000;
      const next = evaluateIdle(idleSec, mission);
      snapshotXRef.current = next.xHeli;
      setSnapshot(next);
      rafRef.current = requestAnimationFrame(tickIdle);
    };

    rafRef.current = requestAnimationFrame(tickIdle);
  };

  useEffect(() => {
    startIdleLoop(0);
    return stopLoop;
  }, []);

  const handleStart = () => {
    const accel = Number.parseFloat(accelInput);
    if (!Number.isFinite(accel) || accel < 0) return;

    stopLoop();
    trailRef.current = [];
    const originX = snapshotXRef.current;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      const next = evaluateSimulation(elapsedSec, accel, mission, trailRef.current, originX);
      trailRef.current = next.trail;
      snapshotXRef.current = next.xHeli;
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
    trailRef.current = [];
    snapshotXRef.current = 0;
    startIdleLoop(0);
  };

  return (
    <div className="h-dvh overflow-hidden lg:h-auto lg:min-h-dvh lg:overflow-visible bg-bg text-ink">
      <div className="max-w-6xl mx-auto h-full lg:h-auto px-3 sm:px-6 py-3 sm:py-6 flex flex-col gap-3 sm:gap-4">
        <header className="flex items-baseline justify-between shrink-0">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-primary">PhyVerse</h1>
          <span className="text-xs font-mono text-ink-muted">GLBB · Heli Intercept</span>
        </header>

        <main className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-[1fr_340px] gap-3 sm:gap-4 lg:items-start">
          <div className="shrink-0">
            <SimulationCanvas snapshot={snapshot} mission={mission} />
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-visible flex flex-col gap-4 pb-2 lg:pb-0">
            <ControlPanel
              mission={mission}
              accelInput={accelInput}
              onAccelChange={setAccelInput}
              phase={snapshot.phase}
              onStart={handleStart}
              onReset={handleReset}
            />
            {snapshot.result && <ResultCard result={snapshot.result} />}
          </div>
        </main>
      </div>
    </div>
  );
}
