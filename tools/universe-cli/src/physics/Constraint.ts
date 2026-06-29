import { createPhysicsId } from "./Physics.js";

export enum ConstraintType {
  Fixed = "fixed",
  Hinge = "hinge",
  Slider = "slider",
  Spring = "spring",
  Distance = "distance",
  Cone = "cone",
  SixDOF = "6dof",
  Point = "point"
}

export interface Constraint {
  id: string;
  type: ConstraintType;
  bodyA: string;
  bodyB: string;
  anchorA: [number, number, number];
  anchorB: [number, number, number];
  enabled: boolean;
  breakForce: number;
  breakTorque: number;
}

export class ConstraintBuilder {
  private constraint: Partial<Constraint> = {
    type: ConstraintType.Fixed,
    bodyA: "",
    bodyB: "",
    anchorA: [0, 0, 0],
    anchorB: [0, 0, 0],
    enabled: true,
    breakForce: Infinity,
    breakTorque: Infinity
  };

  setType(type: ConstraintType): this {
    this.constraint.type = type;
    return this;
  }

  setBodyA(bodyA: string): this {
    this.constraint.bodyA = bodyA;
    return this;
  }

  setBodyB(bodyB: string): this {
    this.constraint.bodyB = bodyB;
    return this;
  }

  setAnchorA(anchorA: [number, number, number]): this {
    this.constraint.anchorA = anchorA;
    return this;
  }

  setAnchorB(anchorB: [number, number, number]): this {
    this.constraint.anchorB = anchorB;
    return this;
  }

  setEnabled(enabled: boolean): this {
    this.constraint.enabled = enabled;
    return this;
  }

  setBreakForce(breakForce: number): this {
    this.constraint.breakForce = breakForce;
    return this;
  }

  setBreakTorque(breakTorque: number): this {
    this.constraint.breakTorque = breakTorque;
    return this;
  }

  build(): Constraint {
    return {
      id: createPhysicsId(),
      type: this.constraint.type!,
      bodyA: this.constraint.bodyA!,
      bodyB: this.constraint.bodyB!,
      anchorA: this.constraint.anchorA!,
      anchorB: this.constraint.anchorB!,
      enabled: this.constraint.enabled!,
      breakForce: this.constraint.breakForce!,
      breakTorque: this.constraint.breakTorque!
    };
  }
}

export class SpringConstraintBuilder extends ConstraintBuilder {
  private stiffness = 10.0;
  private damping = 0.5;
  private restLength = 1.0;

  setStiffness(stiffness: number): this {
    this.stiffness = stiffness;
    return this;
  }

  setDamping(damping: number): this {
    this.damping = damping;
    return this;
  }

  setRestLength(restLength: number): this {
    this.restLength = restLength;
    return this;
  }

  build(): Constraint {
    this.setType(ConstraintType.Spring);
    return super.build();
  }
}

export class DistanceConstraintBuilder extends ConstraintBuilder {
  private distance = 1.0;

  setDistance(distance: number): this {
    this.distance = distance;
    return this;
  }

  build(): Constraint {
    this.setType(ConstraintType.Distance);
    return super.build();
  }
}
