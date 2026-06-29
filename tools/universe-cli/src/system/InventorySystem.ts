import { System, createSystemId } from "./System.js";

export class InventorySystem implements System {
  id = createSystemId();
  name = "InventorySystem";
  priority = 90;
  enabled = true;

  init(): void {
    console.log("InventorySystem initialized");
  }

  update(deltaTime: number): void {
    // Update inventories
  }

  destroy(): void {
    console.log("InventorySystem destroyed");
  }
}
