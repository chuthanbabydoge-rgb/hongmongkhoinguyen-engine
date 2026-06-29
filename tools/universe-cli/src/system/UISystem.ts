import { System, createSystemId } from "./System.js";

export class UISystem implements System {
  id = createSystemId();
  name = "UISystem";
  priority = 150;
  enabled = true;

  init(): void {
    console.log("UISystem initialized");
  }

  update(deltaTime: number): void {
    // Update UI
  }

  destroy(): void {
    console.log("UISystem destroyed");
  }
}
