import { System, createSystemId } from "./System.js";

export class ScriptSystem implements System {
  id = createSystemId();
  name = "ScriptSystem";
  priority = 80;
  enabled = true;

  init(): void {
    console.log("ScriptSystem initialized");
  }

  update(deltaTime: number): void {
    // Execute scripts
  }

  destroy(): void {
    console.log("ScriptSystem destroyed");
  }
}
