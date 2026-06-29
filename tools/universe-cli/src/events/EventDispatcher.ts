import { EventBus } from "./EventBus.js";
import { Event } from "./Event.js";

export class EventDispatcher {
  constructor(private readonly eventBus: EventBus) {}

  dispatch<T = unknown>(eventType: string, data?: T, source?: string): string {
    return this.eventBus.emit(eventType, data, source);
  }

  async dispatchAsync<T = unknown>(eventType: string, data?: T, source?: string): Promise<string> {
    return this.eventBus.emitAsync(eventType, data, source);
  }
}
