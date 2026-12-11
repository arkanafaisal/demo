import { useEffect, useRef, useState } from 'react';
import { Shuffle } from 'lucide-react';
import { ControlPanel } from './components/ControlPanel';
import { FormulaHint } from './components/FormulaHint';
import { ResultCard } from './components/ResultCard';
import { SimulationCanvas } from './components/SimulationCanvas';
import { createInitialSnapshot, evaluateIdle, evaluateSimulation, generateRandomMission } from './lib/physics';
import type { MissionParams, SimSnapshot } from './types/simulation';

export default function App() {
  const [mission, setMission] = useState<MissionParams>(() => generateRandomMission());
  const [accel, setAccel] = useState(0);
  const [snapshot, setSnapshot] = useState<SimSnapshot>(() => createInitialSnapshot(mission));

  const rafRef = useRef<number | null>(null);
  const trailRef = useRef(snapshot.trail);
  const idleStartRef = useRef<number>(performance.now());
  const snapshotXRef = useRef(0);
  const panelScrollRef = useRef<HTMLDivElement>(null);

  const stopLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const startIdleLoop = (activeMission: MissionParams, baseX = 0) => {
    stopLoop();
    idleStartRef.current = performance.now() - (baseX / activeMission.v0) * 1000;

    const tickIdle = (now: number) => {
      const idleSec = (now - idleStartRef.current) / 1000;
      const next = evaluateIdle(idleSec, activeMission);
      snapshotXRef.current = next.xHeli;
      setSnapshot(next);
      rafRef.current = requestAnimationFrame(tickIdle);
    };

    rafRef.current = requestAnimationFrame(tickIdle);
  };

  useEffect(() => {
    startIdleLoop(mission, 0);
    return stopLoop;
  }, [mission]);

  const handleStart = () => {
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
    startIdleLoop(mission, 0);
  };

  const handleNewMission = () => {
    stopLoop();
    trailRef.current = [];
    snapshotXRef.current = 0;
    setAccel(0);
    setMission(generateRandomMission());
    panelScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="h-dvh overflow-hidden md:h-auto md:min-h-dvh md:overflow-visible bg-bg text-ink">
      <div className="max-w-6xl mx-auto h-full md:h-auto px-3 sm:px-6 py-3 sm:py-6 flex flex-col gap-3 sm:gap-4">
        <header className="flex items-baseline justify-between shrink-0">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-primary">PhyVerse</h1>
          <span className="text-xs font-mono text-ink-muted">GLBB · Heli Intercept</span>
        </header>

        <main className="flex-1 min-h-0 flex flex-col md:grid md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_340px] gap-3 sm:gap-4 md:items-start">
          <div className="shrink-0 flex flex-col gap-4">
            <SimulationCanvas snapshot={snapshot} mission={mission} />
            <div className="hidden md:block">
              <FormulaHint />
            </div>
          </div>

          <div
            ref={panelScrollRef}
            className="flex-1 min-h-0 overflow-y-auto md:overflow-visible flex flex-col gap-4 pb-2 md:pb-0"
          >
            <ControlPanel
              mission={mission}
              accel={accel}
              onAccelChange={setAccel}
              phase={snapshot.phase}
              onStart={handleStart}
            />
            <div className="md:hidden">
              <FormulaHint />
            </div>
            {snapshot.result && (
              <ResultCard result={snapshot.result} onRetry={handleReset} />
            )}
            <button
              type="button"
              onClick={handleNewMission}
              disabled={snapshot.phase === 'chasing' || snapshot.phase === 'dropping'}
              className="w-full min-h-[44px] shrink-0 bg-surface border border-border hover:bg-surface-muted text-ink font-semibold text-sm rounded-panel px-4 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-xs"
            >
              <Shuffle className="w-4 h-4" />
              <span>Soal Baru</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
