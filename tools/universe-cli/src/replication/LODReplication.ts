export enum LODLevel {
  High = 0,
  Medium = 1,
  Low = 2
}

export class LODReplication {
  private thresholds = [100, 500, 1000];
  private entityLevels = new Map<string, LODLevel>();

  setThresholds(high: number, medium: number, low: number): void {
    this.thresholds = [high, medium, low];
  }

  getThresholds(): number[] {
    return this.thresholds;
  }

  calculateLevel(distance: number): LODLevel {
    if (distance < this.thresholds[0]) {
      return LODLevel.High;
    }
    if (distance < this.thresholds[1]) {
      return LODLevel.Medium;
    }
    return LODLevel.Low;
  }

  setEntityLevel(entityId: string, level: LODLevel): void {
    this.entityLevels.set(entityId, level);
  }

  getEntityLevel(entityId: string): LODLevel | undefined {
    return this.entityLevels.get(entityId);
  }

  updateEntityLevel(entityId: string, distance: number): LODLevel {
    const level = this.calculateLevel(distance);
    this.entityLevels.set(entityId, level);
    return level;
  }

  removeEntity(entityId: string): void {
    this.entityLevels.delete(entityId);
  }

  getEntitiesByLevel(level: LODLevel): string[] {
    const entities: string[] = [];
    this.entityLevels.forEach((l, entityId) => {
      if (l === level) {
        entities.push(entityId);
      }
    });
    return entities;
  }

  clear(): void {
    this.entityLevels.clear();
  }

  getCount(): number {
    return this.entityLevels.size;
  }
}
