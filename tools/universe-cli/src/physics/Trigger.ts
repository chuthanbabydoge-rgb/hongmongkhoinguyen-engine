import { Collider } from "./Collider.js";

export interface Trigger {
  collider: Collider;
  other: Collider;
}

export interface TriggerEvents {
  onTriggerEnter?: (trigger: Trigger) => void;
  onTriggerStay?: (trigger: Trigger) => void;
  onTriggerExit?: (trigger: Trigger) => void;
}

export class TriggerSystem {
  private activeTriggers = new Map<string, Trigger>();
  private eventHandlers = new Map<string, TriggerEvents>();

  registerHandler(colliderId: string, events: TriggerEvents): void {
    this.eventHandlers.set(colliderId, events);
  }

  unregisterHandler(colliderId: string): void {
    this.eventHandlers.delete(colliderId);
  }

  processEnter(colliderA: Collider, colliderB: Collider): void {
    if (!colliderA.isTrigger && !colliderB.isTrigger) return;

    const triggerA = colliderA.isTrigger ? colliderA : colliderB;
    const other = colliderA.isTrigger ? colliderB : colliderA;

    const key = `${triggerA.id}_${other.id}`;
    if (!this.activeTriggers.has(key)) {
      const trigger: Trigger = { collider: triggerA, other };
      this.activeTriggers.set(key, trigger);
      this.triggerEnter(triggerA, trigger);
    }
  }

  processStay(colliderA: Collider, colliderB: Collider): void {
    if (!colliderA.isTrigger && !colliderB.isTrigger) return;

    const triggerA = colliderA.isTrigger ? colliderA : colliderB;
    const other = colliderA.isTrigger ? colliderB : colliderA;

    const key = `${triggerA.id}_${other.id}`;
    const existing = this.activeTriggers.get(key);
    if (existing) {
      this.triggerStay(triggerA, existing);
    }
  }

  processExit(colliderA: Collider, colliderB: Collider): void {
    if (!colliderA.isTrigger && !colliderB.isTrigger) return;

    const triggerA = colliderA.isTrigger ? colliderA : colliderB;
    const other = colliderA.isTrigger ? colliderB : colliderA;

    const key = `${triggerA.id}_${other.id}`;
    const existing = this.activeTriggers.get(key);
    if (existing) {
      this.triggerExit(triggerA, existing);
      this.activeTriggers.delete(key);
    }
  }

  private triggerEnter(collider: Collider, trigger: Trigger): void {
    const handler = this.eventHandlers.get(collider.id);
    if (handler?.onTriggerEnter) {
      handler.onTriggerEnter(trigger);
    }
  }

  private triggerStay(collider: Collider, trigger: Trigger): void {
    const handler = this.eventHandlers.get(collider.id);
    if (handler?.onTriggerStay) {
      handler.onTriggerStay(trigger);
    }
  }

  private triggerExit(collider: Collider, trigger: Trigger): void {
    const handler = this.eventHandlers.get(collider.id);
    if (handler?.onTriggerExit) {
      handler.onTriggerExit(trigger);
    }
  }

  getActiveTriggers(): Trigger[] {
    return Array.from(this.activeTriggers.values());
  }

  clear(): void {
    this.activeTriggers.clear();
  }
}
