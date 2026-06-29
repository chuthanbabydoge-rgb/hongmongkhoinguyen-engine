import { System, createSystemId } from "./System.js";

export class SystemFactory {
  create(name: string, priority: number = 0): System {
    const system: System = {
      id: createSystemId(),
      name,
      priority,
      enabled: true,
      init(): void {
        // Override in subclasses
      },
      update(deltaTime: number): void {
        // Override in subclasses
      },
      destroy(): void {
        // Override in subclasses
      }
    };
    system.init();
    return system;
  }

  clone(system: System): System {
    const cloned: System = {
      id: createSystemId(),
      name: system.name,
      priority: system.priority,
      enabled: system.enabled,
      init(): void {
        // Override in subclasses
      },
      update(deltaTime: number): void {
        // Override in subclasses
      },
      destroy(): void {
        // Override in subclasses
      }
    };
    cloned.init();
    return cloned;
  }
}
