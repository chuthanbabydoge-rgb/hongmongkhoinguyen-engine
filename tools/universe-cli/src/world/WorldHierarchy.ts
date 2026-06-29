import { World, WorldRegion, WorldSector, WorldChunk } from "./World.js";

export class WorldHierarchy {
  constructor(private readonly world: World) {}

  findRegion(regionId: string): WorldRegion | undefined {
    return this.world.regions.find((r) => r.id === regionId);
  }

  findSector(regionId: string, sectorId: string): WorldSector | undefined {
    const region = this.findRegion(regionId);
    return region?.sectors.find((s) => s.id === sectorId);
  }

  findChunk(regionId: string, sectorId: string, chunkId: string): WorldChunk | undefined {
    const sector = this.findSector(regionId, sectorId);
    return sector?.chunks.find((c) => c.id === chunkId);
  }

  addRegion(region: WorldRegion): void {
    this.world.regions.push(region);
  }

  removeRegion(regionId: string): void {
    const index = this.world.regions.findIndex((r) => r.id === regionId);
    if (index !== -1) {
      this.world.regions.splice(index, 1);
    }
  }

  addSector(regionId: string, sector: WorldSector): boolean {
    const region = this.findRegion(regionId);
    if (region) {
      region.sectors.push(sector);
      return true;
    }
    return false;
  }

  removeSector(regionId: string, sectorId: string): boolean {
    const region = this.findRegion(regionId);
    if (region) {
      const index = region.sectors.findIndex((s) => s.id === sectorId);
      if (index !== -1) {
        region.sectors.splice(index, 1);
        return true;
      }
    }
    return false;
  }

  addChunk(regionId: string, sectorId: string, chunk: WorldChunk): boolean {
    const sector = this.findSector(regionId, sectorId);
    if (sector) {
      sector.chunks.push(chunk);
      return true;
    }
    return false;
  }

  removeChunk(regionId: string, sectorId: string, chunkId: string): boolean {
    const sector = this.findSector(regionId, sectorId);
    if (sector) {
      const index = sector.chunks.findIndex((c) => c.id === chunkId);
      if (index !== -1) {
        sector.chunks.splice(index, 1);
        return true;
      }
    }
    return false;
  }
}
