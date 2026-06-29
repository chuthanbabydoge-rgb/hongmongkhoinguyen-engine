import { Shader } from "./Shader.js";
import { ShaderLogger } from "./ShaderLogger.js";

export interface ShaderContext {
  shader: Shader;
  logger: ShaderLogger;
  deltaTime: number;
  elapsedTime: number;
}

export class ShaderContextFactory {
  static create(
    shader: Shader,
    deltaTime: number,
    elapsedTime: number
  ): ShaderContext {
    return {
      shader,
      logger: new ShaderLogger(shader.id),
      deltaTime,
      elapsedTime
    };
  }
}
