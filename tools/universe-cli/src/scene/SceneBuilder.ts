import { Scene, SceneMetadata, SceneSettings } from "./Scene.js";
import { SceneNodeImpl } from "./SceneNode.js";
import { SceneManifest } from "./SceneManifest.js";

export class SceneBuilder {
  private metadata: Partial<SceneMetadata> = {};
  private settings: Partial<SceneSettings> = {};
  private rootNode: SceneNodeImpl | null = null;
  private customData: Record<string, unknown> = {};

  setId(id: string): SceneBuilder {
    this.metadata.id = id;
    return this;
  }

  setName(name: string): SceneBuilder {
    this.metadata.name = name;
    return this;
  }

  setVersion(version: string): SceneBuilder {
    this.metadata.version = version;
    return this;
  }

  setAuthor(author: string): SceneBuilder {
    this.metadata.author = author;
    return this;
  }

  setDescription(description: string): SceneBuilder {
    this.metadata.description = description;
    return this;
  }

  setSettings(settings: SceneSettings): SceneBuilder {
    this.settings = settings;
    return this;
  }

  setRootNode(node: SceneNodeImpl): SceneBuilder {
    this.rootNode = node;
    return this;
  }

  setCustomData(key: string, value: unknown): SceneBuilder {
    this.customData[key] = value;
    return this;
  }

  createEmptyScene(): Scene {
    const now = new Date().toISOString();
    const rootNode = new SceneNodeImpl("root", "Root");
    
    return {
      id: this.metadata.id ?? "untitled",
      name: this.metadata.name ?? "Untitled Scene",
      version: this.metadata.version ?? "1.0.0",
      author: this.metadata.author ?? "HongMongKhoiNguyen",
      description: this.metadata.description,
      createdAt: now,
      updatedAt: now,
      rootNode: this.rootNode ?? rootNode,
      metadata: this.customData,
      settings: this.settings as SceneSettings,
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

  createFromTemplate(template: SceneManifest): Scene {
    const now = new Date().toISOString();
    const rootNode = new SceneNodeImpl("root", "Root");
    
    return {
      id: template.id,
      name: template.name,
      version: template.version,
      author: template.author,
      description: template.description,
      createdAt: now,
      updatedAt: now,
      rootNode,
      metadata: template.metadata ?? {},
      settings: template.settings,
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

  cloneScene(scene: Scene): Scene {
    const now = new Date().toISOString();
    
    return {
      ...scene,
      id: `${scene.id}_clone`,
      name: `${scene.name} (Clone)`,
      createdAt: now,
      updatedAt: now,
      rootNode: scene.rootNode.clone(),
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
