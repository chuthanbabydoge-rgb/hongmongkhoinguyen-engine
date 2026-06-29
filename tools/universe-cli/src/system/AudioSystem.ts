import { System, createSystemId } from "./System.js";

export class AudioSystem implements System {
  id = createSystemId();
  name = "AudioSystem";
  priority = 70;
  enabled = true;

  init(): void {
    console.log("AudioSystem initialized");
  }

  update(deltaTime: number): void {
    // Update audio
  }

  destroy(): void {
    console.log("AudioSystem destroyed");
  }
}
