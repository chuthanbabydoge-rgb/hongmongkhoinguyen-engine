import { World, WorldMetadata, WorldSettings, WorldEnvironment } from "./World.js";
import { WorldManifest } from "./WorldManifest.js";

export class WorldBuilder {
  private metadata: Partial<WorldMetadata> = {};
  private settings: Partial<WorldSettings> = {};
  private environment: Partial<WorldEnvironment> = {};
  private scenes: string[] = [];
  private customData: Record<string, unknown> = {};

  setId(id: string): WorldBuilder {
    this.metadata.id = id;
    return this;
  }

  setName(name: string): WorldBuilder {
    this.metadata.name = name;
    return this;
  }

  setDisplayName(displayName: string): WorldBuilder {
    this.metadata.displayName = displayName;
    return this;
  }

  setVersion(version: string): WorldBuilder {
    this.metadata.version = version;
    return this;
  }

  setAuthor(author: string): WorldBuilder {
    this.metadata.author = author;
    return this;
  }

  setDescription(description: string): WorldBuilder {
    this.metadata.description = description;
    return this;
  }

  setSettings(settings: WorldSettings): WorldBuilder {
    this.settings = settings;
    return this;
  }

  setEnvironment(environment: WorldEnvironment): WorldBuilder {
    this.environment = environment;
    return this;
  }

  addScene(sceneId: string): WorldBuilder {
    this.scenes.push(sceneId);
    return this;
  }

  setCustomData(key: string, value: unknown): WorldBuilder {
    this.customData[key] = value;
    return this;
  }

  createEmptyWorld(): World {
    const now = new Date().toISOString();
    
    return {
      id: this.metadata.id ?? "untitled",
      name: this.metadata.name ?? "Untitled World",
      displayName: this.metadata.displayName ?? "Untitled World",
      version: this.metadata.version ?? "1.0.0",
      author: this.metadata.author ?? "HongMongKhoiNguyen",
      description: this.metadata.description,
      createdAt: now,
      updatedAt: now,
      metadata: this.customData,
      settings: this.settings as WorldSettings,
      scenes: this.scenes,
      regions: [],
      environment: this.environment as WorldEnvironment,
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

  createFromTemplate(template: WorldManifest): World {
    const now = new Date().toISOString();
    
    return {
      id: template.id,
      name: template.name,
      displayName: template.displayName,
      version: template.version,
      author: template.author,
      description: template.description,
      createdAt: now,
      updatedAt: now,
      metadata: template.metadata ?? {},
      settings: template.settings,
      scenes: [],
      regions: [],
      environment: template.environment,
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

  cloneWorld(world: World): World {
    const now = new Date().toISOString();
    
    return {
      ...world,
      id: `${world.id}_clone`,
      name: `${world.name} (Clone)`,
      displayName: `${world.displayName} (Clone)`,
      createdAt: now,
      updatedAt: now,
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
