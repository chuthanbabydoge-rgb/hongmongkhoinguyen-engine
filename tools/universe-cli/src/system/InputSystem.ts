import { System, createSystemId } from "./System.js";

export class InputSystem implements System {
  id = createSystemId();
  name = "InputSystem";
  priority = 10;
  enabled = true;

  init(): void {
    console.log("InputSystem initialized");
  }

  update(deltaTime: number): void {
    // Process input
  }

  destroy(): void {
    console.log("InputSystem destroyed");
  }
}
