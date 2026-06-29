import { System } from "./System.js";
import { SystemRegistry } from "./SystemRegistry.js";
import { SystemScheduler } from "./SystemScheduler.js";
import { SystemPipeline } from "./SystemPipeline.js";
import { SystemFactory } from "./SystemFactory.js";
import { SystemValidator } from "./SystemValidator.js";
import { SystemLogger } from "./SystemLogger.js";
import { BaseSystemSDK } from "./SystemAPI.js";
import { EventManager } from "../events/EventManager.js";

export const SystemEvents = {
  SystemCreated: "system.created",
  SystemDestroyed: "system.destroyed",
  SystemEnabled: "system.enabled",
  SystemDisabled: "system.disabled",
  SystemUpdated: "system.updated"
} as const;

export class SystemManager extends BaseSystemSDK {
  private static instance: SystemManager;
  readonly registry = new SystemRegistry();
  readonly scheduler = new SystemScheduler();
  readonly pipeline = new SystemPipeline();
  readonly factory = new SystemFactory();
  readonly validator = new SystemValidator();

  constructor() {
    super();
  }

  static getInstance(): SystemManager {
    if (!SystemManager.instance) {
      SystemManager.instance = new SystemManager();
    }
    return SystemManager.instance;
  }

  static reset(): void {
    SystemManager.instance = new SystemManager();
  }

  create(name: string, priority: number = 0): System {
    const system = this.factory.create(name, priority);
    this.registry.register(system);
    EventManager.getInstance().emit(SystemEvents.SystemCreated, { systemId: system.id }, "SystemManager");
    return system;
  }

  destroy(systemId: string): boolean {
    const system = this.registry.find(systemId);
    if (system) {
      system.destroy();
      this.registry.unregister(systemId);
      EventManager.getInstance().emit(SystemEvents.SystemDestroyed, { systemId }, "SystemManager");
      return true;
    }
    return false;
  }

  enable(systemId: string): boolean {
    const system = this.registry.find(systemId);
    if (system) {
      system.enabled = true;
      EventManager.getInstance().emit(SystemEvents.SystemEnabled, { systemId }, "SystemManager");
      return true;
    }
    return false;
  }

  disable(systemId: string): boolean {
    const system = this.registry.find(systemId);
    if (system) {
      system.enabled = false;
      EventManager.getInstance().emit(SystemEvents.SystemDisabled, { systemId }, "SystemManager");
      return true;
    }
    return false;
  }

  update(deltaTime: number): void {
    const systems = this.registry.list();
    for (const system of systems) {
      if (system.enabled) {
        system.update(deltaTime);
      }
    }
    EventManager.getInstance().emit(SystemEvents.SystemUpdated, { deltaTime }, "SystemManager");
  }

  find(systemId: string): System | undefined {
    return this.registry.find(systemId);
  }

  list(): System[] {
    return this.registry.list();
  }
}
