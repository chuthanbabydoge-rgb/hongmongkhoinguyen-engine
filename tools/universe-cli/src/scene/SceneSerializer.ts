import { Scene } from "./Scene.js";

export class SceneSerializer {
  serialize(scene: Scene): string {
    return JSON.stringify(scene, null, 2);
  }

  deserialize(data: string): Scene | null {
    try {
      return JSON.parse(data) as Scene;
    } catch (error) {
      console.error(`Failed to deserialize scene: ${(error as Error).message}`);
      return null;
    }
  }

  export(scene: Scene, format: "json" | "binary"): string | Buffer {
    if (format === "json") {
      return this.serialize(scene);
    }
    return Buffer.from(this.serialize(scene));
  }

  import(data: string | Buffer): Scene | null {
    const str = data instanceof Buffer ? data.toString("utf8") : data;
    return this.deserialize(str as string);
  }
}
