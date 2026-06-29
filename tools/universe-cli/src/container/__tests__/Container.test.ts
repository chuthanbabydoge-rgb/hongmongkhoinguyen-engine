import { Container } from "../Container.js";
import { ContainerLifetime } from "../ContainerLifetime.js";

describe("Container", () => {
  let container: Container;

  beforeEach(() => {
    container = new Container();
  });

  test("should register and resolve singleton", () => {
    let counter = 0;
    container.registerSingleton("test", () => ({ value: ++counter }));
    const instance1 = container.resolve("test");
    const instance2 = container.resolve("test");
    expect(instance1).toBe(instance2);
    expect((instance1 as { value: number }).value).toBe(1);
  });

  test("should register and resolve transient", () => {
    let counter = 0;
    container.registerTransient("test", () => ({ value: ++counter }));
    const instance1 = container.resolve("test");
    const instance2 = container.resolve("test");
    expect(instance1).not.toBe(instance2);
    expect((instance1 as { value: number }).value).toBe(1);
    expect((instance2 as { value: number }).value).toBe(2);
  });

  test("should register and resolve scoped", () => {
    let counter = 0;
    container.registerScoped("test", () => ({ value: ++counter }));
    const instance1 = container.resolve("test", "workspace");
    const instance2 = container.resolve("test", "workspace");
    const instance3 = container.resolve("test", "runtime");
    expect(instance1).toBe(instance2);
    expect(instance1).not.toBe(instance3);
  });

  test("should remove registration", () => {
    container.registerSingleton("test", () => ({}));
    expect(container.has("test")).toBe(true);
    container.remove("test");
    expect(container.has("test")).toBe(false);
  });

  test("should clear all registrations", () => {
    container.registerSingleton("test1", () => ({}));
    container.registerSingleton("test2", () => ({}));
    container.clear();
    expect(container.has("test1")).toBe(false);
    expect(container.has("test2")).toBe(false);
  });

  test("should resolve constructable class", () => {
    class TestService {
      constructor(public readonly value: string = "test") {}
    }
    const instance = container.resolve(TestService);
    expect(instance).toBeInstanceOf(TestService);
  });

  test("should resolve constructable class with dependencies", () => {
    class Dependency {
      public readonly value = "dependency";
    }
    class TestService {
      constructor(public readonly dep: Dependency) {}
    }
    container.registerSingleton("Dependency", () => new Dependency());
    const instance = container.resolve(TestService);
    expect(instance).toBeInstanceOf(TestService);
    expect((instance as { dep: Dependency }).dep.value).toBe("dependency");
  });
});
