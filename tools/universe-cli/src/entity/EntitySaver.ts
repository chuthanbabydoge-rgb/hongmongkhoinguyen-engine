import fs from "node:fs";
import path from "node:path";
import { EntityManifest } from "./EntityManifest.js";
import { EntityManifestParser } from "./EntityManifest.js";

export class EntitySaver {
  constructor(private readonly entityRoot: string) {}

  async save(entityId: string, manifest: EntityManifest): Promise<boolean> {
    const entityPath = path.join(this.entityRoot, entityId);
    const manifestPath = path.join(entityPath, "hmk-entity.json");

    fs.mkdirSync(entityPath, { recursive: true });
    fs.writeFileSync(manifestPath, EntityManifestParser.stringify(manifest));

    return true;
  }

  async saveBinary(entityId: string, data: Buffer): Promise<boolean> {
    const entityPath = path.join(this.entityRoot, entityId);
    const binaryPath = path.join(entityPath, "entity.bin");

    fs.mkdirSync(entityPath, { recursive: true });
    fs.writeFileSync(binaryPath, data);

    return true;
  }
}
