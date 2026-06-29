import { System, createSystemId } from "./System.js";

export class LightingSystem implements System {
  id = createSystemId();
  name = "LightingSystem";
  priority = 110;
  enabled = true;

  init(): void {
    console.log("LightingSystem initialized");
  }

  update(deltaTime: number): void {
    // Update lighting
  }

  destroy(): void {
    console.log("LightingSystem destroyed");
  }
}
