import { Container } from "./Container.js";
import { ContainerFactory } from "./ContainerFactory.js";

export interface ContainerValidationResult {
  valid: boolean;
  errors: string[];
}

export class ContainerManager {
  constructor(private readonly container: Container) {}

  static async create(): Promise<ContainerManager> {
    const factory = new ContainerFactory();
    const container = await factory.create();
    return new ContainerManager(container);
  }

  list(): string[] {
    return this.container.registry.entries().map((entry) => String(entry.key));
  }

  info(key: string): { key: string; lifetime: string } | undefined {
    const registration = this.container.registry.get(key);
    if (!registration) {
      return undefined;
    }
    return {
      key: String(registration.key),
      lifetime: registration.lifetime
    };
  }

  validate(): ContainerValidationResult {
    const errors: string[] = [];
    if (!this.container.has("WorkspaceManager")) {
      errors.push("WorkspaceManager is not registered");
    }
    if (!this.container.has("RuntimeManager")) {
      errors.push("RuntimeManager is not registered");
    }
    if (!this.container.has("LifecycleManager")) {
      errors.push("LifecycleManager is not registered");
    }
    return { valid: errors.length === 0, errors };
  }

  resolve<T = unknown>(key: string | symbol | Function): T {
    return this.container.resolve<T>(key);
  }
}
