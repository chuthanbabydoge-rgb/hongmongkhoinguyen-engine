import { System, createSystemId } from "./System.js";

export class PhysicsSystem implements System {
  id = createSystemId();
  name = "PhysicsSystem";
  priority = 50;
  enabled = true;

  init(): void {
    console.log("PhysicsSystem initialized");
  }

  update(deltaTime: number): void {
    // Update physics
  }

  destroy(): void {
    console.log("PhysicsSystem destroyed");
  }
}
