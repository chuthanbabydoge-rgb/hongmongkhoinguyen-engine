import { Container } from "./Container.js";

export class ContainerBuilder {
  private readonly container = new Container();

  registerSingleton<T = unknown>(key: string | symbol | Function, factory: () => T): ContainerBuilder {
    this.container.registerSingleton(key, factory);
    return this;
  }

  registerScoped<T = unknown>(key: string | symbol | Function, factory: () => T): ContainerBuilder {
    this.container.registerScoped(key, factory);
    return this;
  }

  registerTransient<T = unknown>(key: string | symbol | Function, factory: () => T): ContainerBuilder {
    this.container.registerTransient(key, factory);
    return this;
  }

  build(): Container {
    return this.container;
  }
}
