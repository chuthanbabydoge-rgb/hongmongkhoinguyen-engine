import { ContainerFactory } from "../ContainerFactory.js";

describe("ContainerFactory", () => {
  test("should create container with default services", async () => {
    const factory = new ContainerFactory();
    const container = await factory.create();
    
    expect(container.has("WorkspaceManager")).toBe(true);
    expect(container.has("RuntimeManager")).toBe(true);
    expect(container.has("LifecycleManager")).toBe(true);
    expect(container.has("FrameworkManager")).toBe(true);
    expect(container.has("ModuleInstaller")).toBe(true);
    expect(container.has("PluginManager")).toBe(true);
    expect(container.has("WorkspaceGenerator")).toBe(true);
  });

  test("should destroy container", async () => {
    const factory = new ContainerFactory();
    const container = await factory.create();
    container.registerSingleton("test", () => ({}));
    factory.destroy(container);
    expect(container.has("test")).toBe(false);
  });
});
