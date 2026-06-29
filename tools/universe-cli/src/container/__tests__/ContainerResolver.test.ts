import { Container } from "../Container.js";
import { ContainerScope } from "../ContainerScope.js";

describe("ContainerResolver", () => {
  let container: Container;

  beforeEach(() => {
    container = new Container();
  });

  test("should resolve singleton", () => {
    let counter = 0;
    container.registerSingleton("test", () => ({ value: ++counter }));
    const instance1 = container.resolve("test");
    const instance2 = container.resolve("test");
    expect(instance1).toBe(instance2);
  });

  test("should resolve transient", () => {
    let counter = 0;
    container.registerTransient("test", () => ({ value: ++counter }));
    const instance1 = container.resolve("test");
    const instance2 = container.resolve("test");
    expect(instance1).not.toBe(instance2);
  });

  test("should resolve scoped with scope", () => {
    let counter = 0;
    container.registerScoped("test", () => ({ value: ++counter }));
    const instance1 = container.resolve("test", "workspace" as ContainerScope);
    const instance2 = container.resolve("test", "workspace" as ContainerScope);
    expect(instance1).toBe(instance2);
  });

  test("should throw error for scoped without scope", () => {
    container.registerScoped("test", () => ({}));
    expect(() => container.resolve("test")).toThrow("Scoped service requires a scope");
  });

  test("should throw error for unregistered service", () => {
    expect(() => container.resolve("nonexistent")).toThrow("Service not registered");
  });

  test("should resolve many", () => {
    container.registerSingleton("test", () => ({ value: 1 }));
    const instances = container.resolveAll("test");
    expect(instances).toHaveLength(1);
  });
});
