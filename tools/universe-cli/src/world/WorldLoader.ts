import fs from "node:fs";
import path from "node:path";
import { WorldManifestParser } from "./WorldManifest.js";

export class WorldLoader {
  constructor(private readonly worldRoot: string) {}

  async load(worldId: string): Promise<unknown | null> {
    const worldPath = path.join(this.worldRoot, worldId, "hmk-world.json");
    if (!fs.existsSync(worldPath)) {
      return null;
    }

    const manifest = WorldManifestParser.parse(worldPath);
    return manifest;
  }

  async loadBinary(worldId: string): Promise<Buffer | null> {
    const binaryPath = path.join(this.worldRoot, worldId, "world.bin");
    if (!fs.existsSync(binaryPath)) {
      return null;
    }

    return fs.readFileSync(binaryPath);
  }
}
