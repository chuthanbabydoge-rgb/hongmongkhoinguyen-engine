import fs from "node:fs";
import path from "node:path";
import { SceneManifestParser } from "./SceneManifest.js";

export class SceneLoader {
  constructor(private readonly sceneRoot: string) {}

  async load(sceneId: string): Promise<unknown | null> {
    const scenePath = path.join(this.sceneRoot, sceneId, "hmk-scene.json");
    if (!fs.existsSync(scenePath)) {
      return null;
    }

    const manifest = SceneManifestParser.parse(scenePath);
    return manifest;
  }

  async loadBinary(sceneId: string): Promise<Buffer | null> {
    const binaryPath = path.join(this.sceneRoot, sceneId, "scene.bin");
    if (!fs.existsSync(binaryPath)) {
      return null;
    }

    return fs.readFileSync(binaryPath);
  }
}
