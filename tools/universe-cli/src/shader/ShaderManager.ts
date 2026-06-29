import { Shader, ShaderStage, ShaderLanguage, CompilationTarget, createShaderId } from "./Shader.js";
import { ShaderRegistry } from "./ShaderRegistry.js";
import { ShaderLoader } from "./ShaderLoader.js";
import { ShaderCompiler } from "./ShaderCompiler.js";
import { ShaderReflection } from "./ShaderReflection.js";
import { ShaderValidator } from "./ShaderValidator.js";
import { ShaderFactory } from "./ShaderFactory.js";
import { ShaderLibrary } from "./ShaderLibrary.js";
import { ShaderCache } from "./ShaderCache.js";
import { ShaderVariantManager } from "./ShaderVariant.js";
import { ShaderLifecycle } from "./ShaderLifecycle.js";
import { ShaderLogger } from "./ShaderLogger.js";
import { BaseShaderSDK } from "./ShaderAPI.js";
import { EventManager } from "../events/EventManager.js";

export const ShaderEvents = {
  ShaderCreated: "shader.created",
  ShaderLoaded: "shader.loaded",
  ShaderCompiling: "shader.compiling",
  ShaderCompiled: "shader.compiled",
  ShaderValidated: "shader.validated",
  ShaderReflected: "shader.reflected",
  ShaderCached: "shader.cached",
  ShaderDestroyed: "shader.destroyed"
} as const;

export class ShaderManager extends BaseShaderSDK {
  private static instance: ShaderManager;
  readonly registry = new ShaderRegistry();
  readonly loader = new ShaderLoader();
  readonly compiler = new ShaderCompiler();
  readonly reflection = new ShaderReflection();
  readonly validator = new ShaderValidator();
  readonly factory = new ShaderFactory();
  readonly library = new ShaderLibrary();
  readonly shaderCache = new ShaderCache();
  readonly variant = new ShaderVariantManager();
  readonly lifecycle = new ShaderLifecycle();

  constructor() {
    super();
  }

  static getInstance(): ShaderManager {
    if (!ShaderManager.instance) {
      ShaderManager.instance = new ShaderManager();
    }
    return ShaderManager.instance;
  }

  static reset(): void {
    ShaderManager.instance = new ShaderManager();
  }

  create(name: string, stage: ShaderStage, language: ShaderLanguage): Shader | null {
    const shader = this.factory.create(name, stage, language);
    if (shader) {
      this.registry.register(shader);
      EventManager.getInstance().emit(ShaderEvents.ShaderCreated, { shaderId: shader.id }, "ShaderManager");
    }
    return shader;
  }

  async compile(shaderId: string, target: CompilationTarget): Promise<boolean> {
    const shader = this.registry.find(shaderId);
    if (shader) {
      EventManager.getInstance().emit(ShaderEvents.ShaderCompiling, { shaderId }, "ShaderManager");
      const compiled = await this.compiler.compile(shader, target);
      if (compiled) {
        shader.compiled = true;
        EventManager.getInstance().emit(ShaderEvents.ShaderCompiled, { shaderId }, "ShaderManager");
      }
      return compiled;
    }
    return false;
  }

  validate(shaderId: string): boolean {
    const shader = this.registry.find(shaderId);
    if (shader) {
      const valid = this.validator.validate(shader).valid;
      if (valid) {
        shader.validated = true;
        EventManager.getInstance().emit(ShaderEvents.ShaderValidated, { shaderId }, "ShaderManager");
      }
      return valid;
    }
    return false;
  }

  reflect(shaderId: string): boolean {
    const shader = this.registry.find(shaderId);
    if (shader) {
      const reflected = this.reflection.reflect(shader);
      if (reflected) {
        shader.reflected = true;
        EventManager.getInstance().emit(ShaderEvents.ShaderReflected, { shaderId }, "ShaderManager");
      }
      return reflected;
    }
    return false;
  }

  cache(shaderId: string): boolean {
    const shader = this.registry.find(shaderId);
    if (shader) {
      this.shaderCache.add(shader);
      EventManager.getInstance().emit(ShaderEvents.ShaderCached, { shaderId }, "ShaderManager");
      return true;
    }
    return false;
  }

  async load(path: string): Promise<Shader | null> {
    const shader = await this.loader.load(path);
    if (shader) {
      this.registry.register(shader);
      EventManager.getInstance().emit(ShaderEvents.ShaderLoaded, { shaderId: shader.id }, "ShaderManager");
    }
    return shader;
  }

  async reload(shaderId: string): Promise<boolean> {
    const shader = this.registry.find(shaderId);
    if (shader && shader.source) {
      const reloaded = await this.compiler.compile(shader, shader.target);
      return reloaded;
    }
    return false;
  }

  destroy(shaderId: string): boolean {
    return this.registry.unregister(shaderId);
  }

  find(shaderId: string): Shader | undefined {
    return this.registry.find(shaderId);
  }

  list(): Shader[] {
    return this.registry.list();
  }
}
