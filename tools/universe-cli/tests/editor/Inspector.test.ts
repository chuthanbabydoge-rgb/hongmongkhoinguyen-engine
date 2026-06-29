import { describe, it, expect, beforeEach } from "vitest";
import { InspectorWindow } from "../../src/editor/InspectorWindow.js";

describe("InspectorWindow", () => {
  let inspector: InspectorWindow;

  beforeEach(() => {
    inspector = new InspectorWindow();
  });

  it("should create inspector window", () => {
    expect(inspector).toBeDefined();
    expect(inspector.getId()).toBe("inspector");
  });

  it("should set target id", () => {
    inspector.setTargetId("entity1");
    expect(inspector.getTargetId()).toBe("entity1");
  });

  it("should set components", () => {
    const components = [
      {
        id: "comp1",
        name: "Transform",
        type: "transform",
        properties: [],
        enabled: true
      }
    ];
    inspector.setComponents(components);
    expect(inspector.getComponents().length).toBe(1);
  });

  it("should add component", () => {
    inspector.addComponent({
      id: "comp1",
      name: "Transform",
      type: "transform",
      properties: [],
      enabled: true
    });
    expect(inspector.getComponents().length).toBe(1);
  });

  it("should remove component", () => {
    inspector.addComponent({
      id: "comp1",
      name: "Transform",
      type: "transform",
      properties: [],
      enabled: true
    });
    inspector.removeComponent("comp1");
    expect(inspector.getComponents().length).toBe(0);
  });

  it("should get component by id", () => {
    inspector.addComponent({
      id: "comp1",
      name: "Transform",
      type: "transform",
      properties: [],
      enabled: true
    });
    const component = inspector.getComponent("comp1");
    expect(component).toBeDefined();
    expect(component?.name).toBe("Transform");
  });

  it("should update component property", () => {
    inspector.addComponent({
      id: "comp1",
      name: "Transform",
      type: "transform",
      properties: [
        { name: "position", value: { x: 0, y: 0, z: 0 }, type: "vector3", readonly: false }
      ],
      enabled: true
    });
    inspector.updateComponentProperty("comp1", "position", { x: 1, y: 2, z: 3 });
    const component = inspector.getComponent("comp1");
    expect(component?.properties[0].value).toEqual({ x: 1, y: 2, z: 3 });
  });

  it("should copy component", () => {
    inspector.addComponent({
      id: "comp1",
      name: "Transform",
      type: "transform",
      properties: [
        { name: "position", value: { x: 0, y: 0, z: 0 }, type: "vector3", readonly: false }
      ],
      enabled: true
    });
    const copied = inspector.copyComponent("comp1");
    expect(copied).toBeDefined();
    expect(copied?.id).toBe("comp1_copy");
  });

  it("should paste component", () => {
    const component = {
      id: "comp1",
      name: "Transform",
      type: "transform",
      properties: [],
      enabled: true
    };
    inspector.pasteComponent(component);
    expect(inspector.getComponents().length).toBe(1);
  });

  it("should set component enabled", () => {
    inspector.addComponent({
      id: "comp1",
      name: "Transform",
      type: "transform",
      properties: [],
      enabled: true
    });
    inspector.setComponentEnabled("comp1", false);
    expect(inspector.isComponentEnabled("comp1")).toBe(false);
  });

  it("should clear inspector", () => {
    inspector.setTargetId("entity1");
    inspector.addComponent({
      id: "comp1",
      name: "Transform",
      type: "transform",
      properties: [],
      enabled: true
    });
    inspector.clear();
    expect(inspector.getTargetId()).toBe(null);
    expect(inspector.getComponents().length).toBe(0);
  });
});
