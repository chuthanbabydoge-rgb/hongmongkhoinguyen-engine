import fs from "node:fs";
import path from "node:path";
import { EntityManifestParser } from "./EntityManifest.js";

export class EntityLoader {
  constructor(private readonly entityRoot: string) {}

  async load(entityId: string): Promise<unknown | null> {
    const entityPath = path.join(this.entityRoot, entityId, "hmk-entity.json");
    if (!fs.existsSync(entityPath)) {
      return null;
    }

    const manifest = EntityManifestParser.parse(entityPath);
    return manifest;
  }

  async loadBinary(entityId: string): Promise<Buffer | null> {
    const binaryPath = path.join(this.entityRoot, entityId, "entity.bin");
    if (!fs.existsSync(binaryPath)) {
      return null;
    }

    return fs.readFileSync(binaryPath);
  }
}
