import { EventBus } from "../EventBus.js";
import { EventListener } from "../Event.js";

describe("EventBus", () => {
  let eventBus: EventBus;

  beforeEach(() => {
    eventBus = new EventBus();
  });

  test("should emit and receive events", () => {
    const listener = jest.fn();
    eventBus.on("test", listener);
    eventBus.emit("test", { value: 42 });
    expect(listener).toHaveBeenCalled();
    expect((listener.mock.calls[0][0] as { data: { value: number } }).data.value).toBe(42);
  });

  test("should emit async events", async () => {
    const listener = jest.fn();
    eventBus.on("test", listener);
    await eventBus.emitAsync("test", { value: 42 });
    expect(listener).toHaveBeenCalled();
  });

  test("should support once listeners", () => {
    const listener = jest.fn();
    eventBus.once("test", listener);
    eventBus.emit("test");
    eventBus.emit("test");
    expect(listener).toHaveBeenCalledTimes(1);
  });

  test("should remove listeners", () => {
    const listener = jest.fn();
    const subscriptionId = eventBus.on("test", listener);
    eventBus.off("test", subscriptionId);
    eventBus.emit("test");
    expect(listener).not.toHaveBeenCalled();
  });

  test("should remove all listeners for event type", () => {
    const listener1 = jest.fn();
    const listener2 = jest.fn();
    eventBus.on("test", listener1);
    eventBus.on("test", listener2);
    eventBus.removeAll("test");
    eventBus.emit("test");
    expect(listener1).not.toHaveBeenCalled();
    expect(listener2).not.toHaveBeenCalled();
  });

  test("should count listeners", () => {
    eventBus.on("test", () => {});
    eventBus.on("test", () => {});
    expect(eventBus.listenerCount("test")).toBe(2);
  });

  test("should list listener IDs", () => {
    const id1 = eventBus.on("test", () => {});
    const id2 = eventBus.on("test", () => {});
    const listeners = eventBus.listeners("test");
    expect(listeners).toContain(id1);
    expect(listeners).toContain(id2);
  });

  test("should execute middleware", async () => {
    const middleware = jest.fn((event, next) => next());
    eventBus.use(middleware);
    const listener = jest.fn();
    eventBus.on("test", listener);
    await eventBus.emitAsync("test");
    expect(middleware).toHaveBeenCalled();
  });
});
