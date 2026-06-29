import { ContainerRegistry, ContainerRegistration } from "./ContainerRegistry.js";
import { ContainerScope, ContainerScopeManager } from "./ContainerScope.js";
import { ContainerLifetime } from "./ContainerLifetime.js";
import { ContainerProvider } from "./ContainerProvider.js";
import { ContainerResolver } from "./ContainerResolver.js";
import { getInjectionMetadata } from "./Inject.js";

export class Container {
  readonly registry = new ContainerRegistry();
  readonly scopeManager = new ContainerScopeManager();
  readonly resolver = new ContainerResolver(this);

  register<T = unknown>(key: string | symbol | Function, lifetime: ContainerLifetime, factory: ContainerProvider<T>): void {
    this.registry.register({ key, lifetime, factory });
  }

  registerSingleton<T = unknown>(key: string | symbol | Function, factory: ContainerProvider<T>): void {
    this.register(key, "singleton", factory);
  }

  registerScoped<T = unknown>(key: string | symbol | Function, factory: ContainerProvider<T>): void {
    this.register(key, "scoped", factory);
  }

  registerTransient<T = unknown>(key: string | symbol | Function, factory: ContainerProvider<T>): void {
    this.register(key, "transient", factory);
  }

  resolve<T = unknown>(key: string | symbol | Function, scope?: ContainerScope): T {
    if (typeof key === "function") {
      return this.resolveConstructable<T>(key, scope);
    }
    return this.resolver.resolve<T>(key, scope);
  }

  resolveAll<T = unknown>(key: string | symbol | Function): T[] {
    return this.resolver.resolveMany<T>(key);
  }

  remove(key: string | symbol | Function): boolean {
    return this.registry.remove(key);
  }

  has(key: string | symbol | Function): boolean {
    return this.registry.get(key) !== undefined;
  }

  clear(): void {
    this.registry.clear();
    this.scopeManager.clear();
  }

  private resolveConstructable<T = unknown>(ctor: Function, scope?: ContainerScope): T {
    if (this.has(ctor)) {
      return this.resolver.resolve<T>(ctor, scope);
    }

    const metadata = getInjectionMetadata(ctor as Function);
    const args: unknown[] = [];
    metadata.forEach((token, index) => {
      args[index] = this.resolve(token as string | symbol | Function, scope);
    });

    const instance = new (ctor as new (...args: unknown[]) => T)(...args);
    return instance;
  }
}
