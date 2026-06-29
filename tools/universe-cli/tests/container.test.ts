import { describe, it, expect } from "vitest";
import { Container } from "../src/container/Container.js";
import { ContainerFactory } from "../src/container/ContainerFactory.js";
import { Injectable, Inject } from "../src/container/index.js";

class GreeterService {
  greet(name: string): string {
    return `Hello ${name}`;
  }
}

@Injectable()
class GreetingService {
  constructor(@Inject(GreeterService) public readonly greeter: GreeterService) {}

  greet(name: string): string {
    return this.greeter.greet(name);
  }
}

describe("container system", () => {
  it("registers and resolves singleton, scoped and transient services", () => {
    const container = new Container();

    container.registerSingleton(GreeterService, () => new GreeterService());
    container.registerScoped("scope-token", () => ({ value: 1 }));
    container.registerTransient("transient-token", () => ({ value: Math.random() }));

    const singletonA = container.resolve(GreeterService);
    const singletonB = container.resolve(GreeterService);
    const scopeA = container.resolve("scope-token", "workspace");
    const scopeB = container.resolve("scope-token", "workspace");
    const transientA = container.resolve("transient-token", "runtime");
    const transientB = container.resolve("transient-token", "runtime");

    expect(singletonA).toBe(singletonB);
    expect(scopeA).toBe(scopeB);
    expect(transientA).not.toBe(transientB);
  });

  it("supports constructor injection through decorators", () => {
    const container = new Container();
    container.registerSingleton(GreeterService, () => new GreeterService());
    const service = container.resolve(GreetingService);

    expect(service.greet("World")).toBe("Hello World");
  });

  it("creates and destroys a default container factory", async () => {
    const factory = new ContainerFactory();
    const container = await factory.create();
    expect(container.has("WorkspaceManager")).toBe(true);
    factory.destroy(container);
    expect(container.has("WorkspaceManager")).toBe(false);
  });
});
