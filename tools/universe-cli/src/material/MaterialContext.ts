import { Material } from "./Material.js";
import { MaterialLogger } from "./MaterialLogger.js";

export interface MaterialContext {
  material: Material;
  logger: MaterialLogger;
  deltaTime: number;
  elapsedTime: number;
}

export class MaterialContextFactory {
  static create(
    material: Material,
    deltaTime: number,
    elapsedTime: number
  ): MaterialContext {
    return {
      material,
      logger: new MaterialLogger(material.id),
      deltaTime,
      elapsedTime
    };
  }
}
