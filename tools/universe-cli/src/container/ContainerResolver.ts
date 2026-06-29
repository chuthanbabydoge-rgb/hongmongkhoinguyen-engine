import { Container } from "./Container.js";
import { ContainerRegistration } from "./ContainerRegistry.js";
import { ContainerScope } from "./ContainerScope.js";

export class ContainerResolver {
  constructor(private readonly container: Container) {}

  resolve<T = unknown>(key: string | symbol | Function, scope?: ContainerScope): T {
    const registration = this.container.registry.get(key);
    if (!registration) {
      throw new Error(`Service not registered: ${String(key)}`);
    }

    if (registration.lifetime === "singleton") {
      if (!registration.instance) {
        registration.instance = registration.factory();
      }
      return registration.instance as T;
    }

    if (registration.lifetime === "scoped") {
      if (!scope) {
        throw new Error("Scoped service requires a scope");
      }
      const scopedKey = `${String(key)}:${scope}`;
      const cached = this.container.scopeManager.get(scope, scopedKey);
      if (cached) {
        return cached as T;
      }
      const instance = registration.factory();
      this.container.scopeManager.set(scope, scopedKey, instance);
      return instance as T;
    }

    return registration.factory() as T;
  }

  resolveMany<T = unknown>(key: string | symbol | Function): T[] {
    const registration = this.container.registry.get(key);
    if (!registration) {
      return [];
    }
    return [this.resolve<T>(key)];
  }
}
