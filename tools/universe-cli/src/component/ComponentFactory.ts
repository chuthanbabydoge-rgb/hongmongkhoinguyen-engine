import { Component, createComponentId } from "./Component.js";
import { ComponentType } from "./ComponentType.js";

export class ComponentFactory {
  create(type: ComponentType, data: Record<string, unknown>): Component {
    const component: Component = {
      id: createComponentId(),
      type,
      enabled: true,
      data: { ...data },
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
    component.init();
    return component;
  }

  clone(component: Component): Component {
    const cloned: Component = {
      id: createComponentId(),
      type: component.type,
      enabled: component.enabled,
      data: { ...component.data },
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

  createFromTemplate(type: ComponentType, template: Record<string, unknown>): Component {
    return this.create(type, template);
  }
}
