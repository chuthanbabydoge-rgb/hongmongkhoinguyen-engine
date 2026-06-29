import { Collider } from "./Collider.js";

export interface Collision {
  colliderA: Collider;
  colliderB: Collider;
  contacts: ContactPoint[];
  normal: [number, number, number];
  impulse: number;
  relativeVelocity: number;
  separation: number;
}

export interface ContactPoint {
  position: [number, number, number];
  normal: [number, number, number];
  penetration: number;
}

export interface CollisionEvents {
  onCollisionEnter?: (collision: Collision) => void;
  onCollisionStay?: (collision: Collision) => void;
  onCollisionExit?: (collision: Collision) => void;
}

export class CollisionSystem {
  private activeCollisions = new Map<string, Collision>();
  private eventHandlers = new Map<string, CollisionEvents>();

  registerHandler(colliderId: string, events: CollisionEvents): void {
    this.eventHandlers.set(colliderId, events);
  }

  unregisterHandler(colliderId: string): void {
    this.eventHandlers.delete(colliderId);
  }

  processCollision(manifold: any): void {
    const key = `${manifold.colliderA.id}_${manifold.colliderB.id}`;
    const existing = this.activeCollisions.get(key);

    const collision: Collision = {
      colliderA: manifold.colliderA,
      colliderB: manifold.colliderB,
      contacts: manifold.contacts,
      normal: manifold.normal,
      impulse: manifold.impulse,
      relativeVelocity: manifold.relativeVelocity,
      separation: manifold.separation
    };

    if (!existing) {
      // Collision enter
      this.triggerEnter(manifold.colliderA, collision);
      this.triggerEnter(manifold.colliderB, collision);
      this.activeCollisions.set(key, collision);
    } else {
      // Collision stay
      this.triggerStay(manifold.colliderA, collision);
      this.triggerStay(manifold.colliderB, collision);
      this.activeCollisions.set(key, collision);
    }
  }

  processSeparation(colliderA: Collider, colliderB: Collider): void {
    const key = `${colliderA.id}_${colliderB.id}`;
    const existing = this.activeCollisions.get(key);

    if (existing) {
      // Collision exit
      this.triggerExit(colliderA, existing);
      this.triggerExit(colliderB, existing);
      this.activeCollisions.delete(key);
    }
  }

  private triggerEnter(collider: Collider, collision: Collision): void {
    const handler = this.eventHandlers.get(collider.id);
    if (handler?.onCollisionEnter) {
      handler.onCollisionEnter(collision);
    }
  }

  private triggerStay(collider: Collider, collision: Collision): void {
    const handler = this.eventHandlers.get(collider.id);
    if (handler?.onCollisionStay) {
      handler.onCollisionStay(collision);
    }
  }

  private triggerExit(collider: Collider, collision: Collision): void {
    const handler = this.eventHandlers.get(collider.id);
    if (handler?.onCollisionExit) {
      handler.onCollisionExit(collision);
    }
  }

  getActiveCollisions(): Collision[] {
    return Array.from(this.activeCollisions.values());
  }

  clear(): void {
    this.activeCollisions.clear();
  }
}
