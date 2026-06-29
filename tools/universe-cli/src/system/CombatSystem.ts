import { System, createSystemId } from "./System.js";

export class CombatSystem implements System {
  id = createSystemId();
  name = "CombatSystem";
  priority = 55;
  enabled = true;

  init(): void {
    console.log("CombatSystem initialized");
  }

  update(deltaTime: number): void {
    // Process combat
  }

  destroy(): void {
    console.log("CombatSystem destroyed");
  }
}
