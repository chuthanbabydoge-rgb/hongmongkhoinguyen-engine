import { Framework } from "./Framework.js";
import { FrameworkType } from "./FrameworkManifest.js";

export class FrameworkFactory {
  static create(config: {
    id: string;
    name: string;
    displayName: string;
    version: string;
    type: FrameworkType;
    author?: string;
    description?: string;
    engine: string;
    entry: string;
    dependencies?: Record<string, string>;
    permissions?: string[];
  }): Framework {
    return {
      id: config.id,
      name: config.name,
      displayName: config.displayName,
      version: config.version,
      type: config.type,
      author: config.author,
      description: config.description,
      engine: config.engine,
      entry: config.entry,
      dependencies: config.dependencies ?? {},
      permissions: (config.permissions ?? []) as any,
      state: "created",
      enabled: true
    };
  }

  static createMMORPGFramework(): Framework {
    return this.create({
      id: "@hmk/mmorpg",
      name: "@hmk/mmorpg",
      displayName: "MMORPG Framework",
      version: "1.0.0",
      type: "mmorpg",
      author: "HongMongKhoiNguyen",
      description: "Massively Multiplayer Online Role-Playing Game Framework",
      engine: ">=1.0.0",
      entry: "dist/index.js",
      dependencies: {},
      permissions: ["runtime", "workspace", "event", "configuration", "package", "plugin", "asset"]
    });
  }

  static createFPSFramework(): Framework {
    return this.create({
      id: "@hmk/fps",
      name: "@hmk/fps",
      displayName: "FPS Framework",
      version: "1.0.0",
      type: "fps",
      author: "HongMongKhoiNguyen",
      description: "First-Person Shooter Framework",
      engine: ">=1.0.0",
      entry: "dist/index.js",
      dependencies: {},
      permissions: ["runtime", "workspace", "event", "configuration", "package", "plugin", "asset"]
    });
  }

  static createEducationFramework(): Framework {
    return this.create({
      id: "@hmk/education",
      name: "@hmk/education",
      displayName: "Education Framework",
      version: "1.0.0",
      type: "education",
      author: "HongMongKhoiNguyen",
      description: "Education and Learning Framework",
      engine: ">=1.0.0",
      entry: "dist/index.js",
      dependencies: {},
      permissions: ["runtime", "workspace", "event", "configuration", "package", "plugin", "asset"]
    });
  }

  static createBusinessFramework(): Framework {
    return this.create({
      id: "@hmk/business",
      name: "@hmk/business",
      displayName: "Business Framework",
      version: "1.0.0",
      type: "business",
      author: "HongMongKhoiNguyen",
      description: "Business Application Framework",
      engine: ">=1.0.0",
      entry: "dist/index.js",
      dependencies: {},
      permissions: ["runtime", "workspace", "event", "configuration", "package", "plugin", "asset"]
    });
  }

  static createMetaverseFramework(): Framework {
    return this.create({
      id: "@hmk/metaverse",
      name: "@hmk/metaverse",
      displayName: "Metaverse Framework",
      version: "1.0.0",
      type: "metaverse",
      author: "HongMongKhoiNguyen",
      description: "Metaverse and Virtual World Framework",
      engine: ">=1.0.0",
      entry: "dist/index.js",
      dependencies: {},
      permissions: ["runtime", "workspace", "event", "configuration", "package", "plugin", "asset"]
    });
  }
}
