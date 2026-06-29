import { Component } from "./Component.js";
import { ComponentType } from "./ComponentType.js";

export class ComponentRegistry {
  private components = new Map<string, Component>();
  private byType = new Map<ComponentType, [string, Component][]>();

  register(component: Component): void {
    this.components.set(component.id, component);
    const type = component.type as ComponentType;
    const list = this.byType.get(type) ?? [];
    list.push([component.id, component]);
    this.byType.set(type, list);
  }

  unregister(componentId: string): void {
    const component = this.components.get(componentId);
    if (component) {
      const type = component.type as ComponentType;
      const list = this.byType.get(type);
      if (list) {
        const index = list.findIndex(([id]) => id === componentId);
        if (index !== -1) {
          list.splice(index, 1);
        }
      }
    }
    this.components.delete(componentId);
  }

  find(componentId: string): Component | undefined {
    return this.components.get(componentId);
  }

  findByType(type: ComponentType): Component[] {
    const list = this.byType.get(type) ?? [];
    return list.map(([, comp]) => comp);
  }

  list(): Component[] {
    return Array.from(this.components.values());
  }

  exists(componentId: string): boolean {
    return this.components.has(componentId);
  }

  clear(): void {
    this.components.clear();
    this.byType.clear();
  }
}
