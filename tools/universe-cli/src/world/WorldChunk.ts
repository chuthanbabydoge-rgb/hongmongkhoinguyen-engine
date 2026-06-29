import { WorldChunk as IWorldChunk } from "./World.js";

export class WorldChunkImpl implements IWorldChunk {
  id: string;
  name: string;
  position: { x: number; y: number; z: number };
  size: { x: number; y: number; z: number };
  scenes: string[] = [];
  loaded = false;
  active = false;
  visible = false;

  constructor(id: string, name: string, position: { x: number; y: number; z: number }, size: { x: number; y: number; z: number }) {
    this.id = id;
    this.name = name;
    this.position = position;
    this.size = size;
  }

  load(): void {
    this.loaded = true;
  }

  unload(): void {
    this.loaded = false;
    this.active = false;
    this.visible = false;
  }

  activate(): void {
    this.active = true;
  }

  deactivate(): void {
    this.active = false;
  }

  setVisible(visible: boolean): void {
    this.visible = visible;
  }
}
