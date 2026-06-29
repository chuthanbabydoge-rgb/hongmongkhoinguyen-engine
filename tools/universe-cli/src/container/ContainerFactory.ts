import { Container } from "./Container.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { LifecycleManager } from "../lifecycle/LifecycleManager.js";
import { FrameworkManager } from "../frameworks/FrameworkManager.js";
import { ModuleInstaller } from "../modules/ModuleInstaller.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { ModuleRegistry } from "../modules/ModuleRegistry.js";
import { WorkspaceGenerator } from "../workspace/WorkspaceGenerator.js";

export class ContainerFactory {
  async create(): Promise<Container> {
    const container = new Container();

    container.registerSingleton("WorkspaceManager", () => new WorkspaceManager());
    container.registerSingleton("RuntimeManager", () => new RuntimeManager());
    container.registerSingleton("LifecycleManager", () => new LifecycleManager());
    container.registerSingleton("FrameworkManager", async () => FrameworkManager.create());
    container.registerSingleton("ModuleInstaller", () => new ModuleInstaller(new ModuleRegistry()));
    container.registerSingleton("PluginManager", () => PluginManager.getInstance());
    container.registerSingleton("WorkspaceGenerator", () => new WorkspaceGenerator());

    return container;
  }

  destroy(container: Container): void {
    container.clear();
  }
}
