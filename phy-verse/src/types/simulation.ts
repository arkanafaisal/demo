export type SimPhase = 'idle' | 'chasing' | 'dropping' | 'finished';

export interface MissionParams {
  dx0: number;     // Initial horizontal gap between heli (x=0) and jeep (x=dx0) in meters
  height: number;  // Helicopter altitude in meters
  v0: number;      // Initial velocity of both heli and jeep in m/s
  tDrop: number;   // Time in seconds when bomb is released
  gravity: number; // Gravitational acceleration in m/s^2
}

export interface Point {
  x: number;
  y: number;
}

export interface SimResult {
  hitType: 'direct' | 'splash' | 'miss';
  errorMeters: number; // x_bomb - x_car at impact
  damage: number;      // 0..100
}

export interface SimSnapshot {
  phase: SimPhase;
  t: number;
  xHeli: number;
  vHeli: number;
  xCar: number;
  xBomb: number;
  yBomb: number;
  cameraX: number;
  trail: Point[];
  result: SimResult | null;
}

