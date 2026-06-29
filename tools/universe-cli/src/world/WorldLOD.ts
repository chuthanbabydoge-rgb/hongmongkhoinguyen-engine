import { WorldLOD as IWorldLOD } from "./World.js";

export class WorldLODManager {
  private lods: IWorldLOD[] = [
    { level: "near", distance: 50, quality: 1.0 },
    { level: "medium", distance: 200, quality: 0.75 },
    { level: "far", distance: 500, quality: 0.5 },
    { level: "ultra_far", distance: 1000, quality: 0.25 }
  ];

  calculateLOD(distance: number): IWorldLOD {
    for (const lod of this.lods) {
      if (distance <= lod.distance) {
        return lod;
      }
    }
    return this.lods[this.lods.length - 1];
  }

  addLOD(lod: IWorldLOD): void {
    this.lods.push(lod);
    this.lods.sort((a, b) => a.distance - b.distance);
  }

  removeLOD(level: string): void {
    this.lods = this.lods.filter((lod) => lod.level !== level);
  }

  getLODs(): IWorldLOD[] {
    return [...this.lods];
  }
}
