import { EventRegistry, EventSubscription } from "../EventRegistry.js";
import { EventListener } from "../Event.js";

describe("EventRegistry", () => {
  let registry: EventRegistry;

  beforeEach(() => {
    registry = new EventRegistry();
  });

  test("should subscribe listener", () => {
    const subscription: EventSubscription = {
      listener: () => {},
      once: false,
      priority: "normal",
      id: "test-id"
    };
    registry.subscribe("test", subscription);
    expect(registry.get("test")).toHaveLength(1);
  });

  test("should unsubscribe listener", () => {
    const subscription: EventSubscription = {
      listener: () => {},
      once: false,
      priority: "normal",
      id: "test-id"
    };
    registry.subscribe("test", subscription);
    registry.unsubscribe("test", "test-id");
    expect(registry.get("test")).toHaveLength(0);
  });

  test("should sort by priority", () => {
    const low: EventSubscription = {
      listener: () => {},
      once: false,
      priority: "low",
      id: "low"
    };
    const high: EventSubscription = {
      listener: () => {},
      once: false,
      priority: "high",
      id: "high"
    };
    registry.subscribe("test", low);
    registry.subscribe("test", high);
    const subscriptions = registry.get("test");
    expect(subscriptions[0].priority).toBe("high");
    expect(subscriptions[1].priority).toBe("low");
  });

  test("should count subscriptions", () => {
    registry.subscribe("test", {
      listener: () => {},
      once: false,
      priority: "normal",
      id: "test-1"
    });
    registry.subscribe("test", {
      listener: () => {},
      once: false,
      priority: "normal",
      id: "test-2"
    });
    expect(registry.count("test")).toBe(2);
  });

  test("should clear all subscriptions", () => {
    registry.subscribe("test", {
      listener: () => {},
      once: false,
      priority: "normal",
      id: "test-id"
    });
    registry.clear();
    expect(registry.count("test")).toBe(0);
  });
});
