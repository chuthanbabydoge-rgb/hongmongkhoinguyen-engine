import { Texture } from "./Texture.js";
import { TextureLogger } from "./TextureLogger.js";

export interface TextureContext {
  texture: Texture;
  logger: TextureLogger;
  deltaTime: number;
  elapsedTime: number;
}

export class TextureContextFactory {
  static create(
    texture: Texture,
    deltaTime: number,
    elapsedTime: number
  ): TextureContext {
    return {
      texture,
      logger: new TextureLogger(texture.id),
      deltaTime,
      elapsedTime
    };
  }
}
