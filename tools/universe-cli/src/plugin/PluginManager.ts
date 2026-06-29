import fs from "node:fs";
import path from "node:path";
import { Plugin, PluginState, PluginAPI } from "./Plugin.js";
import { PluginRegistry } from "./PluginRegistry.js";
import { PluginLoader } from "./PluginLoader.js";
import { PluginInstaller } from "./PluginInstaller.js";
import { PluginLifecycleManager } from "./PluginLifecycle.js";
import { PluginPermissionManager } from "./PluginPermission.js";
import { PluginDependencyResolver } from "./PluginDependency.js";
import { PluginContextFactory } from "./PluginContext.js";
import { EventManager } from "../events/EventManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { Container } from "../container/Container.js";

export const PluginEvents = {
  PluginLoading: "plugin.loading",
  PluginLoaded: "plugin.loaded",
  PluginActivated: "plugin.activated",
  PluginDeactivated: "plugin.deactivated",
  PluginUnloaded: "plugin.unloaded",
  PluginError: "plugin.error"
} as const;

export class PluginManager {
  private static instance: PluginManager;
  readonly registry = new PluginRegistry();
  readonly loader = new PluginLoader();
  readonly lifecycle = new PluginLifecycleManager();
  readonly permissions = new PluginPermissionManager();
  private installer: PluginInstaller;
  private dependencyResolver = new PluginDependencyResolver();
  private loadedPlugins = new Map<string, PluginAPI>();

  constructor(
    private readonly pluginRoot: string,
    private readonly container: Container
  ) {
    const packageManager = PackageManager.getInstance();
    this.installer = new PluginInstaller(packageManager);
  }

  static getInstance(pluginRoot?: string, container?: Container): PluginManager {
    if (!PluginManager.instance) {
      PluginManager.instance = new PluginManager(
        pluginRoot ?? path.join(process.cwd(), "plugins"),
        container ?? new Container()
      );
    }
    return PluginManager.instance;
  }

  static reset(): void {
    PluginManager.instance = new PluginManager(
      path.join(process.cwd(), "plugins"),
      new Container()
    );
  }

  discover(): Plugin[] {
    if (!fs.existsSync(this.pluginRoot)) {
      return [];
    }

    const plugins: Plugin[] = [];
    const entries = fs.readdirSync(this.pluginRoot, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith(".")) {
        const pluginPath = path.join(this.pluginRoot, entry.name);
        const plugin = this.loader.load(pluginPath);
        if (plugin) {
          plugins.push(plugin);
        }
      }
    }

    return plugins;
  }

  async load(pluginName: string): Promise<boolean> {
    EventManager.getInstance().emit(PluginEvents.PluginLoading, { name: pluginName }, "PluginManager");

    const pluginPath = path.join(this.pluginRoot, pluginName);
    const plugin = this.loader.load(pluginPath);

    if (!plugin) {
      EventManager.getInstance().emit(PluginEvents.PluginError, { name: pluginName, error: "Failed to load plugin" }, "PluginManager");
      return false;
    }

    this.registry.register(plugin);
    this.permissions.grant(pluginName, plugin.permissions);
    this.lifecycle.transition(pluginName, "unloaded", "loaded");

    EventManager.getInstance().emit(PluginEvents.PluginLoaded, { name: pluginName }, "PluginManager");
    return true;
  }

  async activate(pluginName: string): Promise<boolean> {
    const plugin = this.registry.get(pluginName);
    if (!plugin || !plugin.enabled) {
      return false;
    }

    const api = await this.loader.loadAPI(plugin);
    if (!api) {
      EventManager.getInstance().emit(PluginEvents.PluginError, { name: pluginName, error: "Failed to load plugin API" }, "PluginManager");
      return false;
    }

    const context = this.createContext(plugin);
    try {
      await api.activate(context);
      this.loadedPlugins.set(pluginName, api);
      this.lifecycle.transition(pluginName, "loaded", "activated");
      plugin.state = "activated";

      EventManager.getInstance().emit(PluginEvents.PluginActivated, { name: pluginName }, "PluginManager");
      return true;
    } catch (error) {
      EventManager.getInstance().emit(PluginEvents.PluginError, { name: pluginName, error: (error as Error).message }, "PluginManager");
      return false;
    }
  }

  async deactivate(pluginName: string): Promise<boolean> {
    const plugin = this.registry.get(pluginName);
    const api = this.loadedPlugins.get(pluginName);

    if (!plugin || !api) {
      return false;
    }

    const context = this.createContext(plugin);
    try {
      await api.deactivate(context);
      this.loadedPlugins.delete(pluginName);
      this.lifecycle.transition(pluginName, "activated", "deactivated");
      plugin.state = "deactivated";

      EventManager.getInstance().emit(PluginEvents.PluginDeactivated, { name: pluginName }, "PluginManager");
      return true;
    } catch (error) {
      EventManager.getInstance().emit(PluginEvents.PluginError, { name: pluginName, error: (error as Error).message }, "PluginManager");
      return false;
    }
  }

  async unload(pluginName: string): Promise<boolean> {
    const api = this.loadedPlugins.get(pluginName);
    if (api) {
      try {
        await api.dispose();
      } catch (error) {
        console.error(`Error disposing plugin ${pluginName}: ${(error as Error).message}`);
      }
      this.loadedPlugins.delete(pluginName);
    }

    this.permissions.revoke(pluginName);
    this.lifecycle.transition(pluginName, "deactivated", "unloaded");
    this.registry.unregister(pluginName);

    EventManager.getInstance().emit(PluginEvents.PluginUnloaded, { name: pluginName }, "PluginManager");
    return true;
  }

  enable(pluginName: string): boolean {
    return this.registry.enable(pluginName);
  }

  disable(pluginName: string): boolean {
    return this.registry.disable(pluginName);
  }

  list(): Plugin[] {
    return this.registry.getAll();
  }

  info(pluginName: string): Plugin | undefined {
    return this.registry.get(pluginName);
  }

  async install(pluginName: string, version?: string): Promise<void> {
    await this.installer.install(pluginName, version);
  }

  async uninstall(pluginName: string): Promise<void> {
    await this.deactivate(pluginName);
    await this.unload(pluginName);
    await this.installer.uninstall(pluginName);
  }

  private createContext(plugin: Plugin) {
    const workspaceManager = this.container.resolve("WorkspaceManager") as WorkspaceManager;
    const runtimeManager = this.container.resolve("RuntimeManager") as RuntimeManager;
    const configurationManager = ConfigurationManager.getInstance();
    const eventManager = EventManager.getInstance();
    const packageManager = PackageManager.getInstance();

    return PluginContextFactory.create(
      workspaceManager,
      runtimeManager,
      configurationManager,
      eventManager,
      this.container,
      packageManager,
      plugin
    );
  }
}
