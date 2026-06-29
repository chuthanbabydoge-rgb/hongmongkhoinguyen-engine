import { EventBus } from "./EventBus.js";
import { EventListener } from "./Event.js";
import { Event } from "./Event.js";

export class EventListenerWrapper {
  constructor(private readonly eventBus: EventBus, private readonly subscriptionId: string) {}

  unsubscribe(): void {
    this.eventBus.off(this.subscriptionId, this.subscriptionId);
  }
}

export function createListener<T = unknown>(
  eventBus: EventBus,
  eventType: string,
  listener: EventListener<T>
): EventListenerWrapper {
  const subscriptionId = eventBus.on(eventType, listener);
  return new EventListenerWrapper(eventBus, subscriptionId);
}
