import { PhysicsSettings } from "./PhysicsSettings.js";
import { PhysicsLogger } from "./PhysicsLogger.js";
import { Rigidbody, RigidbodyUtils } from "./Rigidbody.js";
import { Collider } from "./Collider.js";
import { Constraint } from "./Constraint.js";
import { Broadphase } from "./Broadphase.js";
import { Narrowphase, ContactManifold } from "./Narrowphase.js";
import { PhysicsSolver } from "./PhysicsSolver.js";
import { ForceGenerator } from "./ForceGenerator.js";
import { CollisionLayer } from "./CollisionLayer.js";
import { CollisionMatrix } from "./CollisionMatrix.js";
import { RaycastHit } from "./Raycast.js";
import { createPhysicsId } from "./Physics.js";

export class PhysicsWorld {
  id: string;
  private settings: PhysicsSettings;
  private logger: PhysicsLogger;
  private bodies = new Map<string, Rigidbody>();
  private colliders = new Map<string, Collider>();
  private constraints = new Map<string, Constraint>();
  private broadphase: Broadphase;
  private narrowphase: Narrowphase;
  private solver: PhysicsSolver;
  private forceGenerator: ForceGenerator;
  private collisionLayer: CollisionLayer;
  private collisionMatrix: CollisionMatrix;
  private manifolds = new Map<string, ContactManifold>();
  private gravity: [number, number, number];
  private timeStep: number;
  private substeps: number;
  private sleeping: boolean;
  private ccd: boolean;
  private destroyed = false;

  constructor(id: string, settings: PhysicsSettings) {
    this.id = id;
    this.settings = settings;
    this.logger = new PhysicsLogger(id);
    this.gravity = settings.getGravity();
    this.timeStep = settings.getFixedDeltaTime();
    this.substeps = settings.getSubsteps();
    this.sleeping = settings.getSleeping();
    this.ccd = settings.getCCD();
    
    this.broadphase = new Broadphase();
    this.narrowphase = new Narrowphase();
    this.solver = new PhysicsSolver();
    this.forceGenerator = new ForceGenerator();
    this.collisionLayer = new CollisionLayer();
    this.collisionMatrix = new CollisionMatrix();
  }

  step(dt: number): void {
    if (this.destroyed) return;

    const subDt = dt / this.substeps;

    for (let i = 0; i < this.substeps; i++) {
      this.substep(subDt);
    }
  }

  private substep(dt: number): void {
    // Apply forces
    this.forceGenerator.applyGravity(this.bodies, this.gravity);
    this.forceGenerator.applyCustomForces(this.bodies);

    // Integrate velocities
    for (const body of this.bodies.values()) {
      if (body.awake && body.type !== "static") {
        RigidbodyUtils.integrateVelocity(body, dt);
      }
    }

    // Broadphase collision detection
    const pairs = this.broadphase.findPairs(this.colliders);

    // Narrowphase collision detection
    for (const pair of pairs) {
      const manifold = this.narrowphase.detectCollision(pair.a, pair.b);
      if (manifold) {
        this.manifolds.set(`${pair.a.id}_${pair.b.id}`, manifold);
      }
    }

    // Solve constraints
    this.solver.solve(this.manifolds, this.constraints, dt);

    // Integrate positions
    for (const body of this.bodies.values()) {
      if (body.awake && body.type !== "static") {
        RigidbodyUtils.integratePosition(body, dt);
      }
    }

    // Update sleeping
    if (this.sleeping) {
      this.updateSleeping();
    }
  }

  addBody(body: Rigidbody): void {
    this.bodies.set(body.id, body);
    this.logger.log(`Added body: ${body.id}`);
  }

  removeBody(bodyId: string): boolean {
    return this.bodies.delete(bodyId);
  }

  getBody(bodyId: string): Rigidbody | undefined {
    return this.bodies.get(bodyId);
  }

  addCollider(collider: Collider): void {
    this.colliders.set(collider.id, collider);
    this.broadphase.addCollider(collider);
  }

  removeCollider(colliderId: string): boolean {
    const collider = this.colliders.get(colliderId);
    if (collider) {
      this.broadphase.removeCollider(collider);
      return this.colliders.delete(colliderId);
    }
    return false;
  }

  addConstraint(constraint: Constraint): void {
    this.constraints.set(constraint.id, constraint);
  }

  removeConstraint(constraintId: string): boolean {
    return this.constraints.delete(constraintId);
  }

  raycast(origin: [number, number, number], direction: [number, number, number], maxDistance: number): RaycastHit | null {
    // Simplified raycast implementation
    return null;
  }

  overlap(position: [number, number, number], radius: number): Collider[] {
    return this.broadphase.queryOverlap(position, radius);
  }

  sweep(start: [number, number, number], end: [number, number, number], radius: number): RaycastHit | null {
    return null;
  }

  setGravity(gravity: [number, number, number]): void {
    this.gravity = gravity;
  }

  getGravity(): [number, number, number] {
    return this.gravity;
  }

  setTimeStep(timeStep: number): void {
    this.timeStep = timeStep;
  }

  setSubsteps(substeps: number): void {
    this.substeps = substeps;
  }

  enableSleeping(enable: boolean): void {
    this.sleeping = enable;
  }

  enableCCD(enable: boolean): void {
    this.ccd = enable;
  }

  wakeUp(bodyId: string): void {
    const body = this.bodies.get(bodyId);
    if (body) {
      RigidbodyUtils.wakeUp(body);
    }
  }

  sleep(bodyId: string): void {
    const body = this.bodies.get(bodyId);
    if (body) {
      RigidbodyUtils.sleep(body);
    }
  }

  private updateSleeping(): void {
    for (const body of this.bodies.values()) {
      if (body.awake && RigidbodyUtils.canSleep(body)) {
        RigidbodyUtils.sleep(body);
      }
    }
  }

  getCollisionLayer(): CollisionLayer {
    return this.collisionLayer;
  }

  getCollisionMatrix(): CollisionMatrix {
    return this.collisionMatrix;
  }

  getBodies(): Rigidbody[] {
    return Array.from(this.bodies.values());
  }

  getColliders(): Collider[] {
    return Array.from(this.colliders.values());
  }

  getConstraints(): Constraint[] {
    return Array.from(this.constraints.values());
  }

  getManifolds(): ContactManifold[] {
    return Array.from(this.manifolds.values());
  }

  destroy(): void {
    this.bodies.clear();
    this.colliders.clear();
    this.constraints.clear();
    this.manifolds.clear();
    this.destroyed = true;
    this.logger.log(`Physics world destroyed: ${this.id}`);
  }
}
