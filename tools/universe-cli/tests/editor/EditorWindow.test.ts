import { describe, it, expect } from "vitest";
import { EditorWindow, WindowState } from "../../src/editor/EditorWindow.js";

describe("EditorWindow", () => {
  it("should create a window with id and title", () => {
    const window = new EditorWindow("test", "Test Window");
    expect(window.getId()).toBe("test");
    expect(window.getTitle()).toBe("Test Window");
  });

  it("should set and get title", () => {
    const window = new EditorWindow("test", "Test");
    window.setTitle("New Title");
    expect(window.getTitle()).toBe("New Title");
  });

  it("should set and get position", () => {
    const window = new EditorWindow("test", "Test");
    window.setPosition(100, 200);
    const pos = window.getPosition();
    expect(pos.x).toBe(100);
    expect(pos.y).toBe(200);
  });

  it("should set and get size", () => {
    const window = new EditorWindow("test", "Test");
    window.setSize(800, 600);
    const size = window.getSize();
    expect(size.width).toBe(800);
    expect(size.height).toBe(600);
  });

  it("should set and get visibility", () => {
    const window = new EditorWindow("test", "Test");
    window.setVisible(false);
    expect(window.isVisible()).toBe(false);
  });

  it("should set and get focused state", () => {
    const window = new EditorWindow("test", "Test");
    window.setFocused(true);
    expect(window.isFocused()).toBe(true);
  });

  it("should set and get dockable state", () => {
    const window = new EditorWindow("test", "Test");
    window.setDockable(false);
    expect(window.isDockable()).toBe(false);
  });

  it("should set and get floating state", () => {
    const window = new EditorWindow("test", "Test");
    window.setFloating(true);
    expect(window.isFloating()).toBe(true);
  });

  it("should set and get window state", () => {
    const window = new EditorWindow("test", "Test");
    window.setState(WindowState.Maximized);
    expect(window.getState()).toBe(WindowState.Maximized);
  });

  it("should open window", () => {
    const window = new EditorWindow("test", "Test");
    window.close();
    window.open();
    expect(window.isVisible()).toBe(true);
    expect(window.getState()).toBe(WindowState.Normal);
  });

  it("should close window", () => {
    const window = new EditorWindow("test", "Test");
    window.close();
    expect(window.isVisible()).toBe(false);
    expect(window.getState()).toBe(WindowState.Closed);
  });

  it("should minimize window", () => {
    const window = new EditorWindow("test", "Test");
    window.minimize();
    expect(window.getState()).toBe(WindowState.Minimized);
  });

  it("should maximize window", () => {
    const window = new EditorWindow("test", "Test");
    window.maximize();
    expect(window.getState()).toBe(WindowState.Maximized);
  });

  it("should restore window", () => {
    const window = new EditorWindow("test", "Test");
    window.maximize();
    window.restore();
    expect(window.getState()).toBe(WindowState.Normal);
  });

  it("should clone window", () => {
    const window = new EditorWindow("test", "Test");
    window.setPosition(100, 200);
    window.setSize(800, 600);
    const cloned = window.clone();
    expect(cloned.getId()).toBe("test");
    expect(cloned.getPosition()).toEqual({ x: 100, y: 200 });
    expect(cloned.getSize()).toEqual({ width: 800, height: 600 });
  });
});
