export type SpawnType = "player" | "npc" | "monster" | "vehicle" | "object";

export interface SpawnPoint {
  id: string;
  type: SpawnType;
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number; w: number };
  enabled: boolean;
}

export class WorldSpawnManager {
  private spawnPoints = new Map<string, SpawnPoint>();

  addSpawnPoint(spawnPoint: SpawnPoint): void {
    this.spawnPoints.set(spawnPoint.id, spawnPoint);
  }

  removeSpawnPoint(id: string): void {
    this.spawnPoints.delete(id);
  }

  getSpawnPoint(id: string): SpawnPoint | undefined {
    return this.spawnPoints.get(id);
  }

  getSpawnPointsByType(type: SpawnType): SpawnPoint[] {
    return Array.from(this.spawnPoints.values()).filter((sp) => sp.type === type);
  }

  getAllSpawnPoints(): SpawnPoint[] {
    return Array.from(this.spawnPoints.values());
  }

  enableSpawnPoint(id: string): void {
    const spawnPoint = this.spawnPoints.get(id);
    if (spawnPoint) {
      spawnPoint.enabled = true;
    }
  }

  disableSpawnPoint(id: string): void {
    const spawnPoint = this.spawnPoints.get(id);
    if (spawnPoint) {
      spawnPoint.enabled = false;
    }
  }
}
