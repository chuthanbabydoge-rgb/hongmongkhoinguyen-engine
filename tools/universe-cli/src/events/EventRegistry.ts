import { EventListener, EventAsyncListener, EventPriority } from "./Event.js";

export interface EventSubscription {
  listener: EventListener | EventAsyncListener;
  once: boolean;
  priority: EventPriority;
  id: string;
}

export class EventRegistry {
  private readonly subscriptions = new Map<string, EventSubscription[]>();

  subscribe(eventType: string, subscription: EventSubscription): void {
    const existing = this.subscriptions.get(eventType) ?? [];
    existing.push(subscription);
    existing.sort((a, b) => this.priorityToNumber(b.priority) - this.priorityToNumber(a.priority));
    this.subscriptions.set(eventType, existing);
  }

  unsubscribe(eventType: string, subscriptionId: string): void {
    const existing = this.subscriptions.get(eventType);
    if (!existing) return;
    const filtered = existing.filter((sub) => sub.id !== subscriptionId);
    if (filtered.length === 0) {
      this.subscriptions.delete(eventType);
    } else {
      this.subscriptions.set(eventType, filtered);
    }
  }

  get(eventType: string): EventSubscription[] {
    return this.subscriptions.get(eventType) ?? [];
  }

  getAll(): Map<string, EventSubscription[]> {
    return new Map(this.subscriptions);
  }

  clear(eventType?: string): void {
    if (eventType) {
      this.subscriptions.delete(eventType);
    } else {
      this.subscriptions.clear();
    }
  }

  count(eventType: string): number {
    return this.subscriptions.get(eventType)?.length ?? 0;
  }

  private priorityToNumber(priority: EventPriority): number {
    const priorityMap: Record<EventPriority, number> = {
      low: 1,
      normal: 2,
      high: 3,
      critical: 4
    };
    return priorityMap[priority] ?? 2;
  }
}
