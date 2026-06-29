import { Component } from "./Component.js";
import { ComponentRegistry } from "./ComponentRegistry.js";
import { ComponentStorage } from "./ComponentStorage.js";
import { ComponentPool } from "./ComponentPool.js";
import { ComponentFactory } from "./ComponentFactory.js";
import { ComponentSerializer } from "./ComponentSerializer.js";
import { ComponentValidator } from "./ComponentValidator.js";
import { ComponentLifecycle } from "./ComponentLifecycle.js";
import { ComponentMetadata } from "./ComponentMetadata.js";
import { ComponentLogger } from "./ComponentLogger.js";
import { BaseComponentSDK } from "./ComponentAPI.js";
import { EventManager } from "../events/EventManager.js";
import { ComponentType } from "./ComponentType.js";

export const ComponentEvents = {
  ComponentCreated: "component.created",
  ComponentDestroyed: "component.destroyed",
  ComponentAttached: "component.attached",
  ComponentDetached: "component.detached",
  ComponentCloned: "component.cloned",
  ComponentSerialized: "component.serialized",
  ComponentDeserialized: "component.deserialized",
  ComponentValidated: "component.validated"
} as const;

export class ComponentManager extends BaseComponentSDK {
  private static instance: ComponentManager;
  readonly registry = new ComponentRegistry();
  readonly storage = new ComponentStorage();
  readonly pool = new ComponentPool();
  readonly factory = new ComponentFactory();
  readonly serializer = new ComponentSerializer();
  readonly validator = new ComponentValidator();
  readonly lifecycle = new ComponentLifecycle();

  constructor() {
    super();
  }

  static getInstance(): ComponentManager {
    if (!ComponentManager.instance) {
      ComponentManager.instance = new ComponentManager();
    }
    return ComponentManager.instance;
  }

  static reset(): void {
    ComponentManager.instance = new ComponentManager();
  }

  async create(type: ComponentType, data: Record<string, unknown>): Promise<Component | null> {
    const component = this.factory.create(type, data);
    if (component) {
      this.registry.register(component);
      this.lifecycle.setState("Created");
      EventManager.getInstance().emit(ComponentEvents.ComponentCreated, { componentId: component.id }, "ComponentManager");
      return component;
    }
    return null;
  }

  destroy(componentId: string): boolean {
    const component = this.registry.find(componentId);
    if (component) {
      component.destroy();
      this.registry.unregister(componentId);
      this.pool.release(component);
      this.lifecycle.setState("Destroyed");
      EventManager.getInstance().emit(ComponentEvents.ComponentDestroyed, { componentId }, "ComponentManager");
      return true;
    }
    return false;
  }

  attach(entityId: string, component: Component): boolean {
    this.storage.attach(entityId, component);
    this.lifecycle.setState("Attached");
    EventManager.getInstance().emit(ComponentEvents.ComponentAttached, { entityId, componentId: component.id }, "ComponentManager");
    return true;
  }

  detach(entityId: string, componentId: string): boolean {
    const component = this.storage.detach(entityId, componentId);
    if (component) {
      this.lifecycle.setState("Detached");
      EventManager.getInstance().emit(ComponentEvents.ComponentDetached, { entityId, componentId }, "ComponentManager");
      return true;
    }
    return false;
  }

  clone(componentId: string): Component | null {
    const component = this.registry.find(componentId);
    if (component) {
      const cloned = this.factory.clone(component);
      this.registry.register(cloned);
      EventManager.getInstance().emit(ComponentEvents.ComponentCloned, { componentId: cloned.id }, "ComponentManager");
      return cloned;
    }
    return null;
  }

  serialize(componentId: string): string | null {
    const component = this.registry.find(componentId);
    if (component) {
      const serialized = this.serializer.serialize(component);
      EventManager.getInstance().emit(ComponentEvents.ComponentSerialized, { componentId }, "ComponentManager");
      return serialized;
    }
    return null;
  }

  deserialize(data: string): Component | null {
    const component = this.serializer.deserialize(data);
    if (component) {
      this.registry.register(component);
      EventManager.getInstance().emit(ComponentEvents.ComponentDeserialized, { componentId: component.id }, "ComponentManager");
      return component;
    }
    return null;
  }

  validate(componentId: string): boolean {
    const component = this.registry.find(componentId);
    if (component) {
      const valid = this.validator.validate(component);
      if (valid.valid) {
        this.lifecycle.setState("Validated");
        EventManager.getInstance().emit(ComponentEvents.ComponentValidated, { componentId }, "ComponentManager");
      }
      return valid.valid;
    }
    return false;
  }

  find(componentId: string): Component | undefined {
    return this.registry.find(componentId);
  }

  findAll(type: ComponentType): Component[] {
    return this.registry.findByType(type);
  }

  findByEntity(entityId: string): Component[] {
    return this.storage.findByEntity(entityId);
  }
}
