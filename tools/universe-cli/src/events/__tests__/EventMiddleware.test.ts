import { EventBus } from "../EventBus.js";
import { Event } from "../Event.js";

describe("EventMiddleware", () => {
  test("should execute middleware before listeners", async () => {
    const eventBus = new EventBus();
    const middlewareOrder: string[] = [];
    
    eventBus.use((event, next) => {
      middlewareOrder.push("middleware");
      next();
    });
    
    eventBus.on("test", () => {
      middlewareOrder.push("listener");
    });
    
    await eventBus.emitAsync("test");
    expect(middlewareOrder).toEqual(["middleware", "listener"]);
  });

  test("should support multiple middleware", async () => {
    const eventBus = new EventBus();
    const middlewareOrder: string[] = [];
    
    eventBus.use((event, next) => {
      middlewareOrder.push("middleware1");
      next();
    });
    
    eventBus.use((event, next) => {
      middlewareOrder.push("middleware2");
      next();
    });
    
    eventBus.on("test", () => {
      middlewareOrder.push("listener");
    });
    
    await eventBus.emitAsync("test");
    expect(middlewareOrder).toEqual(["middleware1", "middleware2", "listener"]);
  });

  test("should allow middleware to block event", async () => {
    const eventBus = new EventBus();
    const listener = jest.fn();
    
    eventBus.use((event, next) => {
      return;
    });
    
    eventBus.on("test", listener);
    await eventBus.emitAsync("test");
    expect(listener).not.toHaveBeenCalled();
  });
});
