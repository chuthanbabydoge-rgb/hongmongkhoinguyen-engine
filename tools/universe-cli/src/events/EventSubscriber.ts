import { EventBus } from "./EventBus.js";
import { EventListener } from "./Event.js";
import { Event } from "./Event.js";

export interface EventSubscriberConfig {
  eventBus: EventBus;
  eventType: string;
  listener: EventListener;
  once?: boolean;
  priority?: "low" | "normal" | "high" | "critical";
}

export class EventSubscriber {
  private subscriptionId?: string;

  constructor(private readonly config: EventSubscriberConfig) {}

  subscribe(): string {
    if (this.config.once) {
      this.subscriptionId = this.config.eventBus.once(
        this.config.eventType,
        this.config.listener,
        this.config.priority
      );
    } else {
      this.subscriptionId = this.config.eventBus.on(
        this.config.eventType,
        this.config.listener,
        this.config.priority
      );
    }
    return this.subscriptionId;
  }

  unsubscribe(): void {
    if (this.subscriptionId) {
      this.config.eventBus.off(this.config.eventType, this.subscriptionId);
      this.subscriptionId = undefined;
    }
  }
}
