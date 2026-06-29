import { System, createSystemId } from "./System.js";

export class NavigationSystem implements System {
  id = createSystemId();
  name = "NavigationSystem";
  priority = 45;
  enabled = true;

  init(): void {
    console.log("NavigationSystem initialized");
  }

  update(deltaTime: number): void {
    // Update navigation
  }

  destroy(): void {
    console.log("NavigationSystem destroyed");
  }
}
