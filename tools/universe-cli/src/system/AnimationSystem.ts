import { System, createSystemId } from "./System.js";

export class AnimationSystem implements System {
  id = createSystemId();
  name = "AnimationSystem";
  priority = 60;
  enabled = true;

  init(): void {
    console.log("AnimationSystem initialized");
  }

  update(deltaTime: number): void {
    // Update animations
  }

  destroy(): void {
    console.log("AnimationSystem destroyed");
  }
}
