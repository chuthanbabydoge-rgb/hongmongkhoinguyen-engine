import { System, createSystemId } from "./System.js";

export class NetworkSystem implements System {
  id = createSystemId();
  name = "NetworkSystem";
  priority = 30;
  enabled = true;

  init(): void {
    console.log("NetworkSystem initialized");
  }

  update(deltaTime: number): void {
    // Process network
  }

  destroy(): void {
    console.log("NetworkSystem destroyed");
  }
}
