import { World, WorldMetadata, WorldSettings, WorldEnvironment } from "./World.js";

export class WorldFactory {
  static createEmpty(name: string, displayName: string): World {
    const now = new Date().toISOString();
    
    return {
      id: name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      name,
      displayName,
      version: "1.0.0",
      author: "HongMongKhoiNguyen",
      createdAt: now,
      updatedAt: now,
      metadata: {},
      settings: {
        gravity: { x: 0, y: -9.81, z: 0 },
        ambientLight: { r: 0.5, g: 0.5, b: 0.5 },
        streamingEnabled: true,
        streamingDistance: 500
      },
      scenes: [],
      regions: [],
      environment: {
        gravity: { x: 0, y: -9.81, z: 0 },
        ambientLight: { r: 0.5, g: 0.5, b: 0.5 },
        skybox: "",
        fog: { enabled: false, density: 0, color: { r: 0.5, g: 0.5, b: 0.5 } },
        wind: { x: 0, y: 0, z: 0 },
        temperature: 20
      },
      validate(): boolean {
        return !!this.id && !!this.name && !!this.displayName;
      },
      async save(): Promise<boolean> {
        return true;
      },
      async load(): Promise<boolean> {
        return true;
      }
    };
  }

  static createFromMetadata(metadata: WorldMetadata, settings: WorldSettings, environment: WorldEnvironment): World {
    const now = new Date().toISOString();
    
    return {
      ...metadata,
      createdAt: now,
      updatedAt: now,
      metadata: {},
      settings,
      scenes: [],
      regions: [],
      environment,
      validate(): boolean {
        return !!this.id && !!this.name && !!this.displayName;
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
