import { System, createSystemId } from "./System.js";

export class AISystem implements System {
  id = createSystemId();
  name = "AISystem";
  priority = 40;
  enabled = true;

  init(): void {
    console.log("AISystem initialized");
  }

  update(deltaTime: number): void {
    // Update AI
  }

  destroy(): void {
    console.log("AISystem destroyed");
  }
}
