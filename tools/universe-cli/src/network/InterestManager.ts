import { EventEmitter } from "events";
import { NetworkLogger } from "./NetworkLogger.js";

export enum InterestType {
  AOI = "aoi",
  Distance = "distance",
  Region = "region",
  Grid = "grid",
  Chunk = "chunk",
  World = "world",
  Team = "team",
  Party = "party",
  Guild = "guild"
}

export interface InterestArea {
  id: string;
  type: InterestType;
  position: [number, number, number];
  radius?: number;
  bounds?: [[number, number, number], [number, number, number]];
  teamId?: string;
  partyId?: string;
  guildId?: string;
}

export class InterestManager extends EventEmitter {
  private areas = new Map<string, InterestArea>();
  private entityAreas = new Map<string, string[]>();
  private logger: NetworkLogger;

  constructor() {
    super();
    this.logger = new NetworkLogger();
  }

  addArea(area: InterestArea): void {
    this.areas.set(area.id, area);
    this.logger.debug(`Added interest area: ${area.id}`);
  }

  removeArea(areaId: string): void {
    this.areas.delete(areaId);
    this.logger.debug(`Removed interest area: ${areaId}`);
  }

  addEntityToArea(entityId: string, areaId: string): void {
    const areas = this.entityAreas.get(entityId) || [];
    if (!areas.includes(areaId)) {
      areas.push(areaId);
      this.entityAreas.set(entityId, areas);
    }
  }

  removeEntityFromArea(entityId: string, areaId: string): void {
    const areas = this.entityAreas.get(entityId);
    if (areas) {
      const index = areas.indexOf(areaId);
      if (index >= 0) {
        areas.splice(index, 1);
      }
    }
  }

  getVisibleEntities(areaId: string): string[] {
    const visible: string[] = [];

    for (const [entityId, areas] of this.entityAreas.entries()) {
      if (areas.includes(areaId)) {
        visible.push(entityId);
      }
    }

    return visible;
  }

  isEntityVisibleTo(entityId: string, areaId: string): boolean {
    const areas = this.entityAreas.get(entityId);
    return areas ? areas.includes(areaId) : false;
  }

  tick(deltaTime: number): void {
    // Update interest areas
  }
}
