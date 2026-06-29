import { describe, it, expect, beforeEach } from "vitest";
import { Clipboard, ClipboardData } from "../../src/editor/Clipboard.js";

describe("Clipboard", () => {
  let clipboard: Clipboard;

  beforeEach(() => {
    clipboard = new Clipboard();
  });

  it("should create clipboard", () => {
    expect(clipboard).toBeDefined();
  });

  it("should copy data", () => {
    clipboard.copy("entity", { id: "entity1", name: "Test" });
    expect(clipboard.hasData()).toBe(true);
  });

  it("should cut data", () => {
    clipboard.cut("entity", { id: "entity1", name: "Test" });
    expect(clipboard.hasData()).toBe(true);
  });

  it("should paste data", () => {
    clipboard.copy("entity", { id: "entity1", name: "Test" });
    const pasted = clipboard.paste();
    expect(pasted).toBeDefined();
    expect(pasted?.type).toBe("entity");
  });

  it("should check has data", () => {
    expect(clipboard.hasData()).toBe(false);
    clipboard.copy("entity", { id: "entity1" });
    expect(clipboard.hasData()).toBe(true);
  });

  it("should get type", () => {
    clipboard.copy("entity", { id: "entity1" });
    expect(clipboard.getType()).toBe("entity");
  });

  it("should get data", () => {
    const data = { id: "entity1", name: "Test" };
    clipboard.copy("entity", data);
    expect(clipboard.getData()).toEqual(data);
  });

  it("should clear clipboard", () => {
    clipboard.copy("entity", { id: "entity1" });
    clipboard.clear();
    expect(clipboard.hasData()).toBe(false);
  });

  it("should duplicate data", () => {
    const data = { id: "entity1", name: "Test" };
    clipboard.copy("entity", data);
    const duplicated = clipboard.duplicate();
    expect(duplicated).toBeDefined();
    expect(duplicated?.data).toEqual(data);
    expect(duplicated?.data).not.toBe(data);
  });
});
