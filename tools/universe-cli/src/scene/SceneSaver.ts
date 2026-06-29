import fs from "node:fs";
import path from "node:path";
import { SceneManifest } from "./SceneManifest.js";
import { SceneManifestParser } from "./SceneManifest.js";

export class SceneSaver {
  constructor(private readonly sceneRoot: string) {}

  async save(sceneId: string, manifest: SceneManifest): Promise<boolean> {
    const scenePath = path.join(this.sceneRoot, sceneId);
    const manifestPath = path.join(scenePath, "hmk-scene.json");

    fs.mkdirSync(scenePath, { recursive: true });
    fs.writeFileSync(manifestPath, SceneManifestParser.stringify(manifest));

    return true;
  }

  async saveBinary(sceneId: string, data: Buffer): Promise<boolean> {
    const scenePath = path.join(this.sceneRoot, sceneId);
    const binaryPath = path.join(scenePath, "scene.bin");

    fs.mkdirSync(scenePath, { recursive: true });
    fs.writeFileSync(binaryPath, data);

    return true;
  }
}
