import { EditorWindow } from "./EditorWindow.js";

export interface Property {
  name: string;
  value: unknown;
  type: string;
  readonly: boolean;
}

export interface Component {
  id: string;
  name: string;
  type: string;
  properties: Property[];
  enabled: boolean;
}

export class InspectorWindow extends EditorWindow {
  private targetId: string | null;
  private components: Component[];

  constructor() {
    super("inspector", "Inspector");
    this.targetId = null;
    this.components = [];
  }

  getTargetId(): string | null {
    return this.targetId;
  }

  setTargetId(id: string | null): void {
    this.targetId = id;
  }

  getComponents(): Component[] {
    return this.components;
  }

  setComponents(components: Component[]): void {
    this.components = components;
  }

  addComponent(component: Component): void {
    this.components.push(component);
  }

  removeComponent(id: string): void {
    const index = this.components.findIndex(c => c.id === id);
    if (index !== -1) {
      this.components.splice(index, 1);
    }
  }

  getComponent(id: string): Component | undefined {
    return this.components.find(c => c.id === id);
  }

  updateComponentProperty(componentId: string, propertyName: string, value: unknown): void {
    const component = this.getComponent(componentId);
    if (component) {
      const property = component.properties.find(p => p.name === propertyName);
      if (property && !property.readonly) {
        property.value = value;
      }
    }
  }

  resetComponentProperty(componentId: string, propertyName: string): void {
    const component = this.getComponent(componentId);
    if (component) {
      const property = component.properties.find(p => p.name === propertyName);
      if (property && !property.readonly) {
      }
    }
  }

  copyComponent(id: string): Component | null {
    const component = this.getComponent(id);
    if (!component) {
      return null;
    }
    return {
      ...component,
      id: `${component.id}_copy`,
      properties: component.properties.map(p => ({ ...p }))
    };
  }

  pasteComponent(component: Component): void {
    this.addComponent(component);
  }

  setComponentEnabled(id: string, enabled: boolean): void {
    const component = this.getComponent(id);
    if (component) {
      component.enabled = enabled;
    }
  }

  isComponentEnabled(id: string): boolean {
    const component = this.getComponent(id);
    return component ? component.enabled : false;
  }

  clear(): void {
    this.targetId = null;
    this.components = [];
  }

  render(): void {
  }

  clone(): InspectorWindow {
    const cloned = new InspectorWindow();
    cloned.setTargetId(this.targetId);
    cloned.setComponents(this.components.map(c => ({
      ...c,
      properties: c.properties.map(p => ({ ...p }))
    })));
    return cloned;
  }
}
