import { Material, MaterialType } from "./Material.js";
import { MaterialFactory } from "./MaterialFactory.js";

export class MaterialBuilder {
  private factory = new MaterialFactory();
  private material: Material | null = null;

  constructor() {
    this.reset();
  }

  reset(): void {
    this.material = null;
  }

  setName(name: string): MaterialBuilder {
    if (this.material) {
      this.material.name = name;
    }
    return this;
  }

  setType(type: MaterialType): MaterialBuilder {
    if (this.material) {
      this.material.type = type;
      this.material.shader = this.factory.getDefaultShader(type);
    }
    return this;
  }

  setShader(shader: string): MaterialBuilder {
    if (this.material) {
      this.material.shader = shader;
    }
    return this;
  }

  setParameter(key: string, value: unknown): MaterialBuilder {
    if (this.material) {
      this.material.parameters[key] = value;
    }
    return this;
  }

  setParameters(parameters: Record<string, unknown>): MaterialBuilder {
    if (this.material) {
      this.material.parameters = { ...this.material.parameters, ...parameters };
    }
    return this;
  }

  setTexture(key: string, textureId: string): MaterialBuilder {
    if (this.material) {
      this.material.textures[key] = textureId;
    }
    return this;
  }

  setTextures(textures: Record<string, string>): MaterialBuilder {
    if (this.material) {
      this.material.textures = { ...this.material.textures, ...textures };
    }
    return this;
  }

  setEnabled(enabled: boolean): MaterialBuilder {
    if (this.material) {
      this.material.enabled = enabled;
    }
    return this;
  }

  setDoubleSided(doubleSided: boolean): MaterialBuilder {
    if (this.material) {
      this.material.doubleSided = doubleSided;
    }
    return this;
  }

  setTransparent(transparent: boolean): MaterialBuilder {
    if (this.material) {
      this.material.transparent = transparent;
    }
    return this;
  }

  build(name: string, type: MaterialType): Material {
    this.material = this.factory.create(name, type);
    return this.material;
  }

  getMaterial(): Material | null {
    return this.material;
  }
}
