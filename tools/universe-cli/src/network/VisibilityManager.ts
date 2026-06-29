import { InterestManager, InterestArea, InterestType } from "./InterestManager.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class VisibilityManager {
  private interestManager: InterestManager;
  private logger: NetworkLogger;

  constructor() {
    this.interestManager = new InterestManager();
    this.logger = new NetworkLogger();
  }

  createAOI(id: string, position: [number, number, number], radius: number): void {
    const area: InterestArea = {
      id,
      type: InterestType.AOI,
      position,
      radius
    };
    this.interestManager.addArea(area);
  }

  createDistanceCheck(id: string, position: [number, number, number], radius: number): void {
    const area: InterestArea = {
      id,
      type: InterestType.Distance,
      position,
      radius
    };
    this.interestManager.addArea(area);
  }

  createRegion(id: string, min: [number, number, number], max: [number, number, number]): void {
    const area: InterestArea = {
      id,
      type: InterestType.Region,
      position: min,
      bounds: [min, max]
    };
    this.interestManager.addArea(area);
  }

  addEntityToArea(entityId: string, areaId: string): void {
    this.interestManager.addEntityToArea(entityId, areaId);
  }

  removeEntityFromArea(entityId: string, areaId: string): void {
    this.interestManager.removeEntityFromArea(entityId, areaId);
  }

  getVisibleEntities(areaId: string): string[] {
    return this.interestManager.getVisibleEntities(areaId);
  }

  isEntityVisible(entityId: string, areaId: string): boolean {
    return this.interestManager.isEntityVisibleTo(entityId, areaId);
  }

  tick(deltaTime: number): void {
    this.interestManager.tick(deltaTime);
  }
}
