import { WorldSector as IWorldSector } from "./World.js";

export class WorldSectorImpl implements IWorldSector {
  id: string;
  name: string;
  position: { x: number; y: number; z: number };
  size: { x: number; y: number; z: number };
  chunks: any[] = [];
  scenes: string[] = [];

  constructor(id: string, name: string, position: { x: number; y: number; z: number }, size: { x: number; y: number; z: number }) {
    this.id = id;
    this.name = name;
    this.position = position;
    this.size = size;
  }
}
