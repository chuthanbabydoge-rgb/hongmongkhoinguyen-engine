import { System, createSystemId } from "./System.js";

export class ParticleSystem implements System {
  id = createSystemId();
  name = "ParticleSystem";
  priority = 120;
  enabled = true;

  init(): void {
    console.log("ParticleSystem initialized");
  }

  update(deltaTime: number): void {
    // Update particles
  }

  destroy(): void {
    console.log("ParticleSystem destroyed");
  }
}
