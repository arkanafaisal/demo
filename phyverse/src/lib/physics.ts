import type { MissionParams, Point, SimResult, SimSnapshot } from '../types/simulation';

export const CAR_WIDTH = 10;
export const BLAST_RADIUS = 6;

export const DEFAULT_MISSION: MissionParams = {
  dx0: 54,
  height: 45,
  v0: 15,
  tDrop: 3,
  gravity: 10,
};

export function generateRandomMission(): MissionParams {
  const gravity = 10;
  const tFall = [2, 3][Math.floor(Math.random() * 2)];
  const height = 0.5 * gravity * tFall * tFall;
  const tDrop = [2, 3, 4, 5][Math.floor(Math.random() * 4)];

  // Pick 0.1-precision answer first, ensuring clean integer dx0 that fits the viewport
  const validAccels: number[] = [];
  for (let tenths = 10; tenths <= 65; tenths++) {
    const a = tenths / 10;
    const rawDx0 = a * tDrop * (0.5 * tDrop + tFall);
    if (Math.abs(rawDx0 - Math.round(rawDx0)) < 1e-6 && rawDx0 >= 16 && rawDx0 <= 85) {
      validAccels.push(a);
    }
  }

  const targetAccel = validAccels[Math.floor(Math.random() * validAccels.length)] ?? 2.4;
  const dx0 = Math.round(targetAccel * tDrop * (0.5 * tDrop + tFall));
  const v0 = [10, 12, 15][Math.floor(Math.random() * 3)];

  return {
    dx0,
    height,
    v0,
    tDrop,
    gravity,
  };
}

export function getFallTime(height: number, gravity: number): number {
  return Math.sqrt((2 * height) / gravity);
}

export function getIdealAcceleration(mission: MissionParams): number {
  const tFall = getFallTime(mission.height, mission.gravity);
  return mission.dx0 / (mission.tDrop * (0.5 * mission.tDrop + tFall));
}

export function parseMissionFromQuery(search: string): MissionParams | null {
  const params = new URLSearchParams(search);
  const keys = ['dx0', 'h', 'v0', 't'] as const;
  if (keys.some((k) => !params.has(k))) return null;

  const dx0 = Number(params.get('dx0'));
  const height = Number(params.get('h'));
  const v0 = Number(params.get('v0'));
  const tDrop = Number(params.get('t'));
  const gravity = DEFAULT_MISSION.gravity;

  const values = [dx0, height, v0, tDrop];
  if (values.some((v) => !Number.isFinite(v) || v <= 0)) return null;
  if (dx0 > 200 || height > 200 || v0 > 100 || tDrop > 20) return null;

  const mission: MissionParams = { dx0, height, v0, tDrop, gravity };
  const idealAccel = getIdealAcceleration(mission);
  if (!Number.isFinite(idealAccel) || idealAccel < 0 || idealAccel > 10) return null;

  // Ensure exact 1-decimal precision (0.1 step)
  const tenths = idealAccel * 10;
  if (Math.abs(tenths - Math.round(tenths)) > 1e-6) return null;

  return mission;
}

export function syncMissionToQuery(mission: MissionParams): void {
  const url = new URL(window.location.href);
  url.searchParams.set('dx0', String(mission.dx0));
  url.searchParams.set('h', String(mission.height));
  url.searchParams.set('v0', String(mission.v0));
  url.searchParams.set('t', String(mission.tDrop));
  url.searchParams.delete('g');
  window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
}

export function createInitialSnapshot(mission: MissionParams): SimSnapshot {
  return {
    phase: 'idle',
    t: 0,
    xHeli: 0,
    vHeli: mission.v0,
    xCar: mission.dx0,
    xBomb: 0,
    yBomb: mission.height,
    cameraX: -12,
    trail: [],
    result: null,
  };
}

export function evaluateIdle(idleSec: number, mission: MissionParams): SimSnapshot {
  const xHeli = mission.v0 * idleSec;
  return {
    phase: 'idle',
    t: 0,
    xHeli,
    vHeli: mission.v0,
    xCar: xHeli + mission.dx0,
    xBomb: xHeli,
    yBomb: mission.height,
    cameraX: xHeli - 12,
    trail: [],
    result: null,
  };
}

export function evaluateSimulation(
  t: number,
  accel: number,
  mission: MissionParams,
  prevTrail: Point[],
  originX = 0
): SimSnapshot {
  const { dx0, height, v0, tDrop, gravity } = mission;
  const tFall = getFallTime(height, gravity);
  const tImpact = tDrop + tFall;
  const clampedT = Math.min(t, tImpact);

  const xCar = originX + dx0 + v0 * clampedT;
  const xHeli = originX + v0 * clampedT + 0.5 * accel * clampedT * clampedT;
  const vHeli = v0 + accel * clampedT;

  // Camera tracks heli during Phase 1, locks at drop moment during Phase 2
  const xDrop = originX + v0 * tDrop + 0.5 * accel * tDrop * tDrop;
  const lockedCameraX = xDrop - 12;

  if (clampedT <= tDrop) {
    return {
      phase: 'chasing',
      t: clampedT,
      xHeli,
      vHeli,
      xCar,
      xBomb: xHeli,
      yBomb: height,
      cameraX: xHeli - 12,
      trail: [],
      result: null,
    };
  }

  const tau = clampedT - tDrop;
  const vDropX = v0 + accel * tDrop;
  const xBomb = xDrop + vDropX * tau;
  const yBomb = Math.max(0, height - 0.5 * gravity * tau * tau);

  const trail = [...prevTrail];
  const last = trail[trail.length - 1];
  if (!last || Math.hypot(xBomb - last.x, yBomb - last.y) >= 1.5 || clampedT >= tImpact) {
    trail.push({ x: xBomb, y: yBomb });
  }

  let result: SimResult | null = null;
  if (clampedT >= tImpact) {
    const errorMeters = xBomb - xCar;
    const carHalf = CAR_WIDTH / 2;
    const overlapStart = Math.max(xCar - carHalf, xBomb - BLAST_RADIUS);
    const overlapEnd = Math.min(xCar + carHalf, xBomb + BLAST_RADIUS);
    const overlapWidth = Math.max(0, overlapEnd - overlapStart);

    if (overlapWidth > 0) {
      const score = Math.max(1, Math.min(100, Math.round((overlapWidth / CAR_WIDTH) * 100)));
      result = { hit: true, errorMeters, score };
    } else {
      result = { hit: false, errorMeters, score: 0 };
    }
  }

  return {
    phase: clampedT >= tImpact ? 'finished' : 'dropping',
    t: clampedT,
    xHeli,
    vHeli,
    xCar,
    xBomb,
    yBomb,
    cameraX: lockedCameraX,
    trail,
    result,
  };
}

