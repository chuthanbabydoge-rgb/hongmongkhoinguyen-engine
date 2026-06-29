export interface Snapshot {
  id: number;
  tick: number;
  timestamp: number;
  entities: EntityState[];
}

export interface EntityState {
  id: string;
  position: [number, number, number];
  rotation: [number, number, number, number];
  velocity: [number, number, number];
  angularVelocity: [number, number, number];
  customData?: Record<string, unknown>;
}
