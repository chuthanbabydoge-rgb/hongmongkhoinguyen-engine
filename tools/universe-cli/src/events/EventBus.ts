import { Event, EventListener, EventAsyncListener, EventPriority } from "./Event.js";
import { EventRegistry, EventSubscription } from "./EventRegistry.js";
import { EventLogger } from "./EventLogger.js";

export type EventMiddleware = (event: Event, next: () => void) => void | Promise<void>;

export class EventBus {
  private readonly registry = new EventRegistry();
  private readonly middlewares: EventMiddleware[] = [];
  private readonly logger = new EventLogger();
  private idCounter = 0;

  private generateId(): string {
    return `evt_${++this.idCounter}_${Date.now()}`;
  }

  emit<T = unknown>(eventType: string, data?: T, source?: string, priority: EventPriority = "normal"): string {
    const event: Event = {
      type: eventType,
      timestamp: Date.now(),
      data,
      source,
      priority,
      id: this.generateId()
    };

    this.logger.log("emit", eventType, event.id);

    const subscriptions = this.registry.get(eventType);
    for (const subscription of subscriptions) {
      try {
        subscription.listener(event);
        if (subscription.once) {
          this.registry.unsubscribe(eventType, subscription.id);
        }
      } catch (error) {
        this.logger.error(eventType, error as Error);
      }
    }

    return event.id;
  }

  async emitAsync<T = unknown>(eventType: string, data?: T, source?: string, priority: EventPriority = "normal"): Promise<string> {
    const event: Event = {
      type: eventType,
      timestamp: Date.now(),
      data,
      source,
      priority,
      id: this.generateId()
    };

    this.logger.log("emitAsync", eventType, event.id);

    await this.runMiddlewares(event, async () => {
      const subscriptions = this.registry.get(eventType);
      for (const subscription of subscriptions) {
        try {
          await subscription.listener(event);
          if (subscription.once) {
            this.registry.unsubscribe(eventType, subscription.id);
          }
        } catch (error) {
          this.logger.error(eventType, error as Error);
        }
      }
    });

    return event.id;
  }

  on<T = unknown>(eventType: string, listener: EventListener<T>, priority: EventPriority = "normal"): string {
    const subscription: EventSubscription = {
      listener: listener as EventListener<unknown>,
      once: false,
      priority,
      id: this.generateId()
    };
    this.registry.subscribe(eventType, subscription);
    this.logger.log("subscribe", eventType, subscription.id);
    return subscription.id;
  }

  once<T = unknown>(eventType: string, listener: EventListener<T>, priority: EventPriority = "normal"): string {
    const subscription: EventSubscription = {
      listener: listener as EventListener<unknown>,
      once: true,
      priority,
      id: this.generateId()
    };
    this.registry.subscribe(eventType, subscription);
    this.logger.log("subscribeOnce", eventType, subscription.id);
    return subscription.id;
  }

  off(eventType: string, subscriptionId: string): void {
    this.registry.unsubscribe(eventType, subscriptionId);
    this.logger.log("unsubscribe", eventType, subscriptionId);
  }

  removeAll(eventType?: string): void {
    this.registry.clear(eventType);
    this.logger.log("removeAll", eventType ?? "all", "");
  }

  listenerCount(eventType: string): number {
    return this.registry.count(eventType);
  }

  listeners(eventType: string): string[] {
    return this.registry.get(eventType).map((sub) => sub.id);
  }

  use(middleware: EventMiddleware): void {
    this.middlewares.push(middleware);
  }

  private async runMiddlewares(event: Event, callback: () => Promise<void>): Promise<void> {
    let index = 0;

    const next = async (): Promise<void> => {
      if (index < this.middlewares.length) {
        const middleware = this.middlewares[index++];
        await middleware(event, next);
      } else {
        await callback();
      }
    };

    await next();
  }
}

export { EventListener } from "./Event.js";
