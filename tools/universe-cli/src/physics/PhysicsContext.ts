export interface PhysicsContext {
  worldId: string;
  deltaTime: number;
  fixedDeltaTime: number;
  maxSubsteps: number;
  gravity: [number, number, number];
}

export class PhysicsContextBuilder {
  private context: Partial<PhysicsContext> = {};

  setWorldId(worldId: string): this {
    this.context.worldId = worldId;
    return this;
  }

  setDeltaTime(deltaTime: number): this {
    this.context.deltaTime = deltaTime;
    return this;
  }

  setFixedDeltaTime(fixedDeltaTime: number): this {
    this.context.fixedDeltaTime = fixedDeltaTime;
    return this;
  }

  setMaxSubsteps(maxSubsteps: number): this {
    this.context.maxSubsteps = maxSubsteps;
    return this;
  }

  setGravity(gravity: [number, number, number]): this {
    this.context.gravity = gravity;
    return this;
  }

  build(): PhysicsContext {
    return {
      worldId: this.context.worldId || "default",
      deltaTime: this.context.deltaTime || 0.016,
      fixedDeltaTime: this.context.fixedDeltaTime || 0.02,
      maxSubsteps: this.context.maxSubsteps || 4,
      gravity: this.context.gravity || [0, -9.81, 0]
    };
  }
}
