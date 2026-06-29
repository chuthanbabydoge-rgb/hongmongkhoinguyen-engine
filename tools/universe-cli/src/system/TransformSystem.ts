import { System, createSystemId } from "./System.js";

export class TransformSystem implements System {
  id = createSystemId();
  name = "TransformSystem";
  priority = 100;
  enabled = true;

  init(): void {
    console.log("TransformSystem initialized");
  }

  update(deltaTime: number): void {
    // Update transforms
  }

  destroy(): void {
    console.log("TransformSystem destroyed");
  }
}
