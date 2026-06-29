import { createPhysicsId } from "./Physics.js";

export enum CombineMode {
  Average = "average",
  Multiply = "multiply",
  Minimum = "minimum",
  Maximum = "maximum"
}

export interface PhysicsMaterial {
  id: string;
  name: string;
  staticFriction: number;
  dynamicFriction: number;
  restitution: number;
  combineMode: CombineMode;
}

export class PhysicsMaterialBuilder {
  private material: Partial<PhysicsMaterial> = {
    name: "default",
    staticFriction: 0.5,
    dynamicFriction: 0.5,
    restitution: 0.0,
    combineMode: CombineMode.Average
  };

  setName(name: string): this {
    this.material.name = name;
    return this;
  }

  setStaticFriction(staticFriction: number): this {
    this.material.staticFriction = staticFriction;
    return this;
  }

  setDynamicFriction(dynamicFriction: number): this {
    this.material.dynamicFriction = dynamicFriction;
    return this;
  }

  setRestitution(restitution: number): this {
    this.material.restitution = restitution;
    return this;
  }

  setCombineMode(combineMode: CombineMode): this {
    this.material.combineMode = combineMode;
    return this;
  }

  build(): PhysicsMaterial {
    return {
      id: createPhysicsId(),
      name: this.material.name!,
      staticFriction: this.material.staticFriction!,
      dynamicFriction: this.material.dynamicFriction!,
      restitution: this.material.restitution!,
      combineMode: this.material.combineMode!
    };
  }
}

export class PhysicsMaterialUtils {
  static combineFriction(materialA: PhysicsMaterial, materialB: PhysicsMaterial): number {
    const mode = materialA.combineMode;
    const a = materialA.staticFriction;
    const b = materialB.staticFriction;

    switch (mode) {
      case CombineMode.Average:
        return (a + b) / 2;
      case CombineMode.Multiply:
        return a * b;
      case CombineMode.Minimum:
        return Math.min(a, b);
      case CombineMode.Maximum:
        return Math.max(a, b);
    }
  }

  static combineRestitution(materialA: PhysicsMaterial, materialB: PhysicsMaterial): number {
    const mode = materialA.combineMode;
    const a = materialA.restitution;
    const b = materialB.restitution;

    switch (mode) {
      case CombineMode.Average:
        return (a + b) / 2;
      case CombineMode.Multiply:
        return a * b;
      case CombineMode.Minimum:
        return Math.min(a, b);
      case CombineMode.Maximum:
        return Math.max(a, b);
    }
  }
}
