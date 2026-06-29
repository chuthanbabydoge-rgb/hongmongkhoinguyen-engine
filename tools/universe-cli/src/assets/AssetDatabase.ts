import fs from "node:fs";
import path from "node:path";
import { Asset } from "./Asset.js";
import { AssetRegistry } from "./AssetRegistry.js";
import { AssetDependencyGraph } from "./AssetDependency.js";

export class AssetDatabase {
  private registry = new AssetRegistry();
  private dependencyGraph = new AssetDependencyGraph();
  private dbPath: string;

  constructor(root: string) {
    this.dbPath = path.join(root, ".hmk", "assets.db");
    this.load();
  }

  private load(): void {
    if (fs.existsSync(this.dbPath)) {
      try {
        const data = fs.readFileSync(this.dbPath, "utf8");
        const json = JSON.parse(data);
        
        if (json.assets) {
          for (const asset of json.assets) {
            this.registry.register(asset);
          }
        }

        if (json.dependencies) {
          for (const [from, deps] of Object.entries(json.dependencies)) {
            for (const dep of deps as string[]) {
              this.dependencyGraph.addDependency(from, dep);
            }
          }
        }
      } catch (error) {
        console.error("Failed to load asset database:", error);
      }
    }
  }

  save(): void {
    const data = {
      assets: this.registry.getAll(),
      dependencies: Object.fromEntries(
        this.registry.getAll().map((asset) => [asset.uuid, asset.dependencies])
      )
    };

    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(this.dbPath, JSON.stringify(data, null, 2));
  }

  getRegistry(): AssetRegistry {
    return this.registry;
  }

  getDependencyGraph(): AssetDependencyGraph {
    return this.dependencyGraph;
  }

  addAsset(asset: Asset): void {
    this.registry.register(asset);
    for (const dep of asset.dependencies) {
      this.dependencyGraph.addDependency(asset.uuid, dep);
    }
    this.save();
  }

  removeAsset(uuid: string): void {
    const asset = this.registry.get(uuid);
    if (asset) {
      for (const dep of asset.dependencies) {
        this.dependencyGraph.removeDependency(uuid, dep);
      }
      this.registry.unregister(uuid);
      this.save();
    }
  }

  updateAsset(asset: Asset): void {
    this.registry.unregister(asset.uuid);
    this.registry.register(asset);
    this.save();
  }
}
