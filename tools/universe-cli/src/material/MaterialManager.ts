import { Material, MaterialType, createMaterialId } from "./Material.js";
import { MaterialRegistry } from "./MaterialRegistry.js";
import { MaterialLoader } from "./MaterialLoader.js";
import { MaterialSaver } from "./MaterialSaver.js";
import { MaterialSerializer } from "./MaterialSerializer.js";
import { MaterialFactory } from "./MaterialFactory.js";
import { MaterialValidator } from "./MaterialValidator.js";
import { MaterialLifecycle } from "./MaterialLifecycle.js";
import { MaterialLogger } from "./MaterialLogger.js";
import { BaseMaterialSDK } from "./MaterialAPI.js";
import { EventManager } from "../events/EventManager.js";

export const MaterialEvents = {
  MaterialCreated: "material.created",
  MaterialLoaded: "material.loaded",
  MaterialSaved: "material.saved",
  MaterialChanged: "material.changed",
  MaterialDestroyed: "material.destroyed"
} as const;

export class MaterialManager extends BaseMaterialSDK {
  private static instance: MaterialManager;
  readonly registry = new MaterialRegistry();
  readonly loader = new MaterialLoader();
  readonly saver = new MaterialSaver();
  readonly serializer = new MaterialSerializer();
  readonly factory = new MaterialFactory();
  readonly validator = new MaterialValidator();
  readonly lifecycle = new MaterialLifecycle();

  constructor() {
    super();
  }

  static getInstance(): MaterialManager {
    if (!MaterialManager.instance) {
      MaterialManager.instance = new MaterialManager();
    }
    return MaterialManager.instance;
  }

  static reset(): void {
    MaterialManager.instance = new MaterialManager();
  }

  create(name: string, type: MaterialType): Material | null {
    const material = this.factory.create(name, type);
    if (material) {
      this.registry.register(material);
      EventManager.getInstance().emit(MaterialEvents.MaterialCreated, { materialId: material.id }, "MaterialManager");
    }
    return material;
  }

  clone(materialId: string): Material | null {
    const material = this.registry.find(materialId);
    if (material) {
      const cloned = this.factory.clone(material);
      if (cloned) {
        this.registry.register(cloned);
        return cloned;
      }
    }
    return null;
  }

  destroy(materialId: string): boolean {
    return this.registry.unregister(materialId);
  }

  async load(path: string): Promise<Material | null> {
    const material = await this.loader.load(path);
    if (material) {
      this.registry.register(material);
      EventManager.getInstance().emit(MaterialEvents.MaterialLoaded, { materialId: material.id }, "MaterialManager");
    }
    return material;
  }

  async save(materialId: string, path: string): Promise<boolean> {
    const material = this.registry.find(materialId);
    if (material) {
      const saved = await this.saver.save(material, path);
      if (saved) {
        EventManager.getInstance().emit(MaterialEvents.MaterialSaved, { materialId }, "MaterialManager");
      }
      return saved;
    }
    return false;
  }

  validate(materialId: string): boolean {
    const material = this.registry.find(materialId);
    if (material) {
      return this.validator.validate(material).valid;
    }
    return false;
  }

  list(): Material[] {
    return this.registry.list();
  }

  find(materialId: string): Material | undefined {
    return this.registry.find(materialId);
  }
}
