import { WorldRegion as IWorldRegion } from "./World.js";

export class WorldRegionImpl implements IWorldRegion {
  id: string;
  name: string;
  position: { x: number; y: number; z: number };
  size: { x: number; y: number; z: number };
  sectors: any[] = [];
  scenes: string[] = [];

  constructor(id: string, name: string, position: { x: number; y: number; z: number }, size: { x: number; y: number; z: number }) {
    this.id = id;
    this.name = name;
    this.position = position;
    this.size = size;
  }
}
