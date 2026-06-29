import { Scene, SceneMetadata, SceneSettings } from "./Scene.js";
import { SceneNodeImpl } from "./SceneNode.js";

export class SceneFactory {
  static createEmpty(name: string): Scene {
    const now = new Date().toISOString();
    const rootNode = new SceneNodeImpl("root", "Root");
    
    return {
      id: name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      name,
      version: "1.0.0",
      author: "HongMongKhoiNguyen",
      createdAt: now,
      updatedAt: now,
      rootNode,
      metadata: {},
      settings: {
        gravity: { x: 0, y: -9.81, z: 0 },
        ambientLight: { r: 0.5, g: 0.5, b: 0.5 }
      },
      validate(): boolean {
        return !!this.id && !!this.name && !!this.rootNode;
      },
      async save(): Promise<boolean> {
        return true;
      },
      async load(): Promise<boolean> {
        return true;
      }
    };
  }

  static createFromMetadata(metadata: SceneMetadata, rootNode: SceneNodeImpl, settings: SceneSettings): Scene {
    const now = new Date().toISOString();
    
    return {
      ...metadata,
      createdAt: now,
      updatedAt: now,
      rootNode,
      metadata: {},
      settings,
      validate(): boolean {
        return !!this.id && !!this.name && !!this.rootNode;
      },
      async save(): Promise<boolean> {
        return true;
      },
      async load(): Promise<boolean> {
        return true;
      }
    };
  }
}
