import { System, createSystemId } from "./System.js";

export class RenderSystem implements System {
  id = createSystemId();
  name = "RenderSystem";
  priority = 200;
  enabled = true;

  init(): void {
    console.log("RenderSystem initialized");
  }

  update(deltaTime: number): void {
    // Render entities
  }

  destroy(): void {
    console.log("RenderSystem destroyed");
  }
}
