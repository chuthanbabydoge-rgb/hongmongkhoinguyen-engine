import { Rigidbody } from "./Rigidbody.js";

export enum ForceType {
  Gravity = "gravity",
  Wind = "wind",
  Explosion = "explosion",
  Buoyancy = "buoyancy",
  Spring = "spring",
  Custom = "custom"
}

export interface Force {
  type: ForceType;
  value: [number, number, number];
  position?: [number, number, number];
}

export class ForceGenerator {
  private forces = new Map<string, Force>();

  addForce(bodyId: string, force: Force): void {
    this.forces.set(bodyId, force);
  }

  removeForce(bodyId: string): boolean {
    return this.forces.delete(bodyId);
  }

  applyGravity(bodies: Map<string, Rigidbody>, gravity: [number, number, number]): void {
    for (const body of bodies.values()) {
      if (body.type !== "static") {
        const force: Force = {
          type: ForceType.Gravity,
          value: [
            gravity[0] * body.mass * body.gravityScale,
            gravity[1] * body.mass * body.gravityScale,
            gravity[2] * body.mass * body.gravityScale
          ]
        };
        this.addForce(body.id, force);
      }
    }
  }

  applyCustomForces(bodies: Map<string, Rigidbody>): void {
    for (const [bodyId, force] of this.forces.entries()) {
      const body = bodies.get(bodyId);
      if (body && force.type !== ForceType.Gravity) {
        body.force[0] += force.value[0];
        body.force[1] += force.value[1];
        body.force[2] += force.value[2];
      }
    }
  }

  applyWind(bodies: Map<string, Rigidbody>, wind: [number, number, number]): void {
    for (const body of bodies.values()) {
      if (body.type !== "static") {
        const force: Force = {
          type: ForceType.Wind,
          value: wind
        };
        this.addForce(body.id, force);
      }
    }
  }

  applyExplosion(center: [number, number, number], force: number, radius: number): void {
    // Apply explosion force to bodies within radius
  }

  applyBuoyancy(bodies: Map<string, Rigidbody>, waterLevel: number, density: number): void {
    for (const body of bodies.values()) {
      if (body.type !== "static") {
        const force: Force = {
          type: ForceType.Buoyancy,
          value: [0, density * 9.81, 0]
        };
        this.addForce(body.id, force);
      }
    }
  }

  applySpring(bodyId: string, anchor: [number, number, number], stiffness: number, damping: number): void {
    const force: Force = {
      type: ForceType.Spring,
      value: [0, 0, 0],
      position: anchor
    };
    this.addForce(bodyId, force);
  }

  clear(): void {
    this.forces.clear();
  }
}
