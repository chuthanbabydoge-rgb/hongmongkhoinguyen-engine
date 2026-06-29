import { PhysicsType, createPhysicsId } from "./Physics.js";

export enum RigidbodyType {
  Dynamic = "dynamic",
  Static = "static",
  Kinematic = "kinematic"
}

export interface Rigidbody {
  id: string;
  type: RigidbodyType;
  mass: number;
  velocity: [number, number, number];
  angularVelocity: [number, number, number];
  force: [number, number, number];
  torque: [number, number, number];
  drag: number;
  angularDrag: number;
  centerOfMass: [number, number, number];
  gravityScale: number;
  freezePosition: [boolean, boolean, boolean];
  freezeRotation: [boolean, boolean, boolean];
  sleeping: boolean;
  awake: boolean;
  sleepThreshold: number;
}

export class RigidbodyBuilder {
  private body: Partial<Rigidbody> = {
    type: RigidbodyType.Dynamic,
    mass: 1.0,
    velocity: [0, 0, 0],
    angularVelocity: [0, 0, 0],
    force: [0, 0, 0],
    torque: [0, 0, 0],
    drag: 0.0,
    angularDrag: 0.05,
    centerOfMass: [0, 0, 0],
    gravityScale: 1.0,
    freezePosition: [false, false, false],
    freezeRotation: [false, false, false],
    sleeping: false,
    awake: true,
    sleepThreshold: 0.005
  };

  setType(type: RigidbodyType): this {
    this.body.type = type;
    return this;
  }

  setMass(mass: number): this {
    this.body.mass = mass;
    return this;
  }

  setVelocity(velocity: [number, number, number]): this {
    this.body.velocity = velocity;
    return this;
  }

  setAngularVelocity(angularVelocity: [number, number, number]): this {
    this.body.angularVelocity = angularVelocity;
    return this;
  }

  setDrag(drag: number): this {
    this.body.drag = drag;
    return this;
  }

  setAngularDrag(angularDrag: number): this {
    this.body.angularDrag = angularDrag;
    return this;
  }

  setCenterOfMass(centerOfMass: [number, number, number]): this {
    this.body.centerOfMass = centerOfMass;
    return this;
  }

  setGravityScale(gravityScale: number): this {
    this.body.gravityScale = gravityScale;
    return this;
  }

  freezePosition(x: boolean, y: boolean, z: boolean): this {
    this.body.freezePosition = [x, y, z];
    return this;
  }

  freezeRotation(x: boolean, y: boolean, z: boolean): this {
    this.body.freezeRotation = [x, y, z];
    return this;
  }

  setSleepThreshold(sleepThreshold: number): this {
    this.body.sleepThreshold = sleepThreshold;
    return this;
  }

  build(): Rigidbody {
    return {
      id: createPhysicsId(),
      type: this.body.type!,
      mass: this.body.mass!,
      velocity: this.body.velocity!,
      angularVelocity: this.body.angularVelocity!,
      force: this.body.force!,
      torque: this.body.torque!,
      drag: this.body.drag!,
      angularDrag: this.body.angularDrag!,
      centerOfMass: this.body.centerOfMass!,
      gravityScale: this.body.gravityScale!,
      freezePosition: this.body.freezePosition!,
      freezeRotation: this.body.freezeRotation!,
      sleeping: this.body.sleeping!,
      awake: this.body.awake!,
      sleepThreshold: this.body.sleepThreshold!
    };
  }
}

export class RigidbodyUtils {
  static addForce(body: Rigidbody, force: [number, number, number]): void {
    body.force[0] += force[0];
    body.force[1] += force[1];
    body.force[2] += force[2];
    body.awake = true;
  }

  static addTorque(body: Rigidbody, torque: [number, number, number]): void {
    body.torque[0] += torque[0];
    body.torque[1] += torque[1];
    body.torque[2] += torque[2];
    body.awake = true;
  }

  static move(body: Rigidbody, position: [number, number, number]): void {
    // Move body to position (teleport)
    body.awake = true;
  }

  static teleport(body: Rigidbody, position: [number, number, number]): void {
    // Teleport body to position
    body.awake = true;
  }

  static sleep(body: Rigidbody): void {
    body.sleeping = true;
    body.awake = false;
    body.velocity = [0, 0, 0];
    body.angularVelocity = [0, 0, 0];
  }

  static wakeUp(body: Rigidbody): void {
    body.sleeping = false;
    body.awake = true;
  }

  static isStatic(body: Rigidbody): boolean {
    return body.type === RigidbodyType.Static;
  }

  static isDynamic(body: Rigidbody): boolean {
    return body.type === RigidbodyType.Dynamic;
  }

  static isKinematic(body: Rigidbody): boolean {
    return body.type === RigidbodyType.Kinematic;
  }

  static isAwake(body: Rigidbody): boolean {
    return body.awake;
  }

  static isSleeping(body: Rigidbody): boolean {
    return body.sleeping;
  }

  static canSleep(body: Rigidbody): boolean {
    const speed = Math.sqrt(
      body.velocity[0] ** 2 + body.velocity[1] ** 2 + body.velocity[2] ** 2
    );
    const angularSpeed = Math.sqrt(
      body.angularVelocity[0] ** 2 + body.angularVelocity[1] ** 2 + body.angularVelocity[2] ** 2
    );
    return speed < body.sleepThreshold && angularSpeed < body.sleepThreshold;
  }

  static integrateVelocity(body: Rigidbody, dt: number): void {
    if (body.type === RigidbodyType.Static) return;

    // Apply drag
    body.velocity[0] *= (1 - body.drag * dt);
    body.velocity[1] *= (1 - body.drag * dt);
    body.velocity[2] *= (1 - body.drag * dt);

    body.angularVelocity[0] *= (1 - body.angularDrag * dt);
    body.angularVelocity[1] *= (1 - body.angularDrag * dt);
    body.angularVelocity[2] *= (1 - body.angularDrag * dt);

    // Apply force
    if (body.type === RigidbodyType.Dynamic) {
      const invMass = 1 / body.mass;
      body.velocity[0] += body.force[0] * invMass * dt;
      body.velocity[1] += body.force[1] * invMass * dt;
      body.velocity[2] += body.force[2] * invMass * dt;
    }

    // Reset force
    body.force = [0, 0, 0];
    body.torque = [0, 0, 0];
  }

  static integratePosition(body: Rigidbody, dt: number): void {
    if (body.type === RigidbodyType.Static) return;

    // Apply freeze constraints
    if (!body.freezePosition[0]) {
      // body.position[0] += body.velocity[0] * dt;
    }
    if (!body.freezePosition[1]) {
      // body.position[1] += body.velocity[1] * dt;
    }
    if (!body.freezePosition[2]) {
      // body.position[2] += body.velocity[2] * dt;
    }
  }
}
