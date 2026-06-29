import { WorldEnvironment as IWorldEnvironment } from "./World.js";

export class WorldEnvironmentManager {
  constructor(private readonly environment: IWorldEnvironment) {}

  setGravity(gravity: { x: number; y: number; z: number }): void {
    this.environment.gravity = gravity;
  }

  setAmbientLight(ambient: { r: number; g: number; b: number }): void {
    this.environment.ambientLight = ambient;
  }

  setSkybox(skybox: string): void {
    this.environment.skybox = skybox;
  }

  setFog(enabled: boolean, density: number, color: { r: number; g: number; b: number }): void {
    this.environment.fog = { enabled, density, color };
  }

  setWind(wind: { x: number; y: number; z: number }): void {
    this.environment.wind = wind;
  }

  setTemperature(temperature: number): void {
    this.environment.temperature = temperature;
  }

  getEnvironment(): IWorldEnvironment {
    return { ...this.environment };
  }
}
