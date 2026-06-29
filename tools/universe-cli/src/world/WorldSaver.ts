import fs from "node:fs";
import path from "node:path";
import { WorldManifest } from "./WorldManifest.js";
import { WorldManifestParser } from "./WorldManifest.js";

export class WorldSaver {
  constructor(private readonly worldRoot: string) {}

  async save(worldId: string, manifest: WorldManifest): Promise<boolean> {
    const worldPath = path.join(this.worldRoot, worldId);
    const manifestPath = path.join(worldPath, "hmk-world.json");

    fs.mkdirSync(worldPath, { recursive: true });
    fs.writeFileSync(manifestPath, WorldManifestParser.stringify(manifest));

    return true;
  }

  async saveBinary(worldId: string, data: Buffer): Promise<boolean> {
    const worldPath = path.join(this.worldRoot, worldId);
    const binaryPath = path.join(worldPath, "world.bin");

    fs.mkdirSync(worldPath, { recursive: true });
    fs.writeFileSync(binaryPath, data);

    return true;
  }
}
