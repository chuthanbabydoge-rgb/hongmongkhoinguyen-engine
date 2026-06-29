import { describe, it, expect } from "vitest";
import { EditorDocking } from "../../src/editor/EditorDocking.js";
import { EditorWindow } from "../../src/editor/EditorWindow.js";
import { DockPosition } from "../../src/editor/EditorLayout.js";

describe("EditorDocking", () => {
  it("should create docking system", () => {
    const docking = new EditorDocking();
    expect(docking).toBeDefined();
  });

  it("should have default dock zones", () => {
    const docking = new EditorDocking();
    const zones = docking.getDockZones();
    expect(zones.length).toBe(5);
  });

  it("should dock window left", () => {
    const docking = new EditorDocking();
    const window = new EditorWindow("test", "Test");
    docking.dockLeft(window);
    expect(window.isFloating()).toBe(false);
  });

  it("should dock window right", () => {
    const docking = new EditorDocking();
    const window = new EditorWindow("test", "Test");
    docking.dockRight(window);
    expect(window.isFloating()).toBe(false);
  });

  it("should dock window top", () => {
    const docking = new EditorDocking();
    const window = new EditorWindow("test", "Test");
    docking.dockTop(window);
    expect(window.isFloating()).toBe(false);
  });

  it("should dock window bottom", () => {
    const docking = new EditorDocking();
    const window = new EditorWindow("test", "Test");
    docking.dockBottom(window);
    expect(window.isFloating()).toBe(false);
  });

  it("should dock window center", () => {
    const docking = new EditorDocking();
    const window = new EditorWindow("test", "Test");
    docking.dockCenter(window);
    expect(window.isFloating()).toBe(false);
  });

  it("should float window", () => {
    const docking = new EditorDocking();
    const window = new EditorWindow("test", "Test");
    docking.floatWindow(window, 100, 100);
    expect(window.isFloating()).toBe(true);
    expect(window.getPosition()).toEqual({ x: 100, y: 100 });
  });

  it("should undock window", () => {
    const docking = new EditorDocking();
    const window = new EditorWindow("test", "Test");
    docking.dockLeft(window);
    docking.undockWindow(window);
    const zone = docking.getDockZone("left");
    expect(zone?.windows.includes(window)).toBe(false);
  });

  it("should split vertical", () => {
    const docking = new EditorDocking();
    const zone = docking.getDockZone("left");
    const originalHeight = zone?.height || 0;
    docking.splitVertical("left");
    const updatedZone = docking.getDockZone("left");
    expect(updatedZone?.height).toBe(originalHeight / 2);
  });

  it("should split horizontal", () => {
    const docking = new EditorDocking();
    const zone = docking.getDockZone("left");
    const originalWidth = zone?.width || 0;
    docking.splitHorizontal("left");
    const updatedZone = docking.getDockZone("left");
    expect(updatedZone?.width).toBe(originalWidth / 2);
  });

  it("should get dock zone by id", () => {
    const docking = new EditorDocking();
    const zone = docking.getDockZone("left");
    expect(zone).toBeDefined();
    expect(zone?.position).toBe(DockPosition.Left);
  });

  it("should clear docking", () => {
    const docking = new EditorDocking();
    docking.clear();
    const zones = docking.getDockZones();
    expect(zones.length).toBe(5);
  });
});
