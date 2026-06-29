import { describe, it, expect } from "vitest";
import { EditorLayout } from "../../src/editor/EditorLayout.js";
import { EditorWindow } from "../../src/editor/EditorWindow.js";

describe("EditorLayout", () => {
  it("should create layout system", () => {
    const layout = new EditorLayout();
    expect(layout).toBeDefined();
  });

  it("should save layout", () => {
    const layout = new EditorLayout();
    const window = new EditorWindow("test", "Test");
    layout.saveLayout("default", [window]);
    expect(layout.hasLayout("default")).toBe(true);
  });

  it("should load layout", () => {
    const layout = new EditorLayout();
    const window = new EditorWindow("test", "Test");
    layout.saveLayout("default", [window]);
    const loaded = layout.loadLayout("default");
    expect(loaded).toBeDefined();
    expect(loaded?.name).toBe("default");
  });

  it("should get current layout", () => {
    const layout = new EditorLayout();
    const window = new EditorWindow("test", "Test");
    layout.saveLayout("default", [window]);
    expect(layout.getCurrentLayout()).toBe("default");
  });

  it("should reset layout", () => {
    const layout = new EditorLayout();
    layout.saveLayout("default", []);
    layout.resetLayout();
    expect(layout.getCurrentLayout()).toBe(null);
  });

  it("should export layout", () => {
    const layout = new EditorLayout();
    const window = new EditorWindow("test", "Test");
    layout.saveLayout("default", [window]);
    const exported = layout.exportLayout("default");
    expect(exported).toBeDefined();
    expect(typeof exported).toBe("string");
  });

  it("should import layout", () => {
    const layout = new EditorLayout();
    const window = new EditorWindow("test", "Test");
    layout.saveLayout("default", [window]);
    const exported = layout.exportLayout("default");
    const success = layout.importLayout(exported, "imported");
    expect(success).toBe(true);
    expect(layout.hasLayout("imported")).toBe(true);
  });

  it("should get layout names", () => {
    const layout = new EditorLayout();
    const window = new EditorWindow("test", "Test");
    layout.saveLayout("default", [window]);
    layout.saveLayout("custom", [window]);
    const names = layout.getLayoutNames();
    expect(names.length).toBe(2);
    expect(names).toContain("default");
    expect(names).toContain("custom");
  });

  it("should delete layout", () => {
    const layout = new EditorLayout();
    const window = new EditorWindow("test", "Test");
    layout.saveLayout("default", [window]);
    layout.deleteLayout("default");
    expect(layout.hasLayout("default")).toBe(false);
  });

  it("should clear layouts", () => {
    const layout = new EditorLayout();
    const window = new EditorWindow("test", "Test");
    layout.saveLayout("default", [window]);
    layout.clear();
    expect(layout.getLayoutNames().length).toBe(0);
  });
});
