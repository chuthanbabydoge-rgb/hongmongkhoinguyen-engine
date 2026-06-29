import { describe, it, expect, beforeEach } from "vitest";
import { EditorManager } from "../../src/editor/EditorManager.js";
import { Editor, EditorState } from "../../src/editor/Editor.js";

describe("EditorManager", () => {
  let manager: EditorManager;

  beforeEach(() => {
    manager = EditorManager.getInstance();
    manager.initialize();
  });

  it("should initialize correctly", () => {
    expect(manager.isInitialized()).toBe(true);
  });

  it("should create an editor", () => {
    const editor = manager.createEditor("test-editor");
    expect(editor).toBeDefined();
    expect(editor.getId()).toBe("test-editor");
  });

  it("should destroy an editor", () => {
    manager.createEditor("test-editor");
    manager.destroyEditor("test-editor");
    expect(manager.getRegistry().hasEditor("test-editor")).toBe(false);
  });

  it("should get registry", () => {
    const registry = manager.getRegistry();
    expect(registry).toBeDefined();
  });

  it("should get context", () => {
    const context = manager.getContext();
    expect(context).toBeDefined();
  });

  it("should get logger", () => {
    const logger = manager.getLogger();
    expect(logger).toBeDefined();
  });

  it("should get validator", () => {
    const validator = manager.getValidator();
    expect(validator).toBeDefined();
  });

  it("should get statistics", () => {
    const stats = manager.getStatistics();
    expect(stats).toBeDefined();
  });

  it("should shutdown correctly", () => {
    manager.shutdown();
    expect(manager.isInitialized()).toBe(false);
  });
});
