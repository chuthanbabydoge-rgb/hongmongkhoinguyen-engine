import { EventBus } from "./EventBus.js";

export class EventManager {
  private static instance: EventBus;

  static getInstance(): EventBus {
    if (!EventManager.instance) {
      EventManager.instance = new EventBus();
    }
    return EventManager.instance;
  }

  static reset(): void {
    EventManager.instance = new EventBus();
  }
}
