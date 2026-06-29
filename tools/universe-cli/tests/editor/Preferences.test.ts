import { describe, it, expect, beforeEach } from "vitest";
import { EditorPreferences } from "../../src/editor/EditorPreferences.js";

describe("EditorPreferences", () => {
  let preferences: EditorPreferences;

  beforeEach(() => {
    preferences = new EditorPreferences();
  });

  it("should create preferences", () => {
    expect(preferences).toBeDefined();
  });

  it("should get default theme", () => {
    expect(preferences.getTheme()).toBe("dark");
  });

  it("should set theme", () => {
    preferences.setTheme("light");
    expect(preferences.getTheme()).toBe("light");
  });

  it("should get default language", () => {
    expect(preferences.getLanguage()).toBe("en");
  });

  it("should set language", () => {
    preferences.setLanguage("vi");
    expect(preferences.getLanguage()).toBe("vi");
  });

  it("should get default font size", () => {
    expect(preferences.getFontSize()).toBe(14);
  });

  it("should set font size", () => {
    preferences.setFontSize(16);
    expect(preferences.getFontSize()).toBe(16);
  });

  it("should get default show grid", () => {
    expect(preferences.isShowGrid()).toBe(true);
  });

  it("should set show grid", () => {
    preferences.setShowGrid(false);
    expect(preferences.isShowGrid()).toBe(false);
  });

  it("should get default snap to grid", () => {
    expect(preferences.isSnapToGrid()).toBe(false);
  });

  it("should set snap to grid", () => {
    preferences.setSnapToGrid(true);
    expect(preferences.isSnapToGrid()).toBe(true);
  });

  it("should get default grid size", () => {
    expect(preferences.getGridSize()).toBe(1.0);
  });

  it("should set grid size", () => {
    preferences.setGridSize(0.5);
    expect(preferences.getGridSize()).toBe(0.5);
  });

  it("should get default autosave enabled", () => {
    expect(preferences.isAutosaveEnabled()).toBe(true);
  });

  it("should set autosave enabled", () => {
    preferences.setAutosaveEnabled(false);
    expect(preferences.isAutosaveEnabled()).toBe(false);
  });

  it("should get default autosave interval", () => {
    expect(preferences.getAutosaveInterval()).toBe(300);
  });

  it("should set autosave interval", () => {
    preferences.setAutosaveInterval(600);
    expect(preferences.getAutosaveInterval()).toBe(600);
  });

  it("should get default max undo steps", () => {
    expect(preferences.getMaxUndoSteps()).toBe(100);
  });

  it("should set max undo steps", () => {
    preferences.setMaxUndoSteps(50);
    expect(preferences.getMaxUndoSteps()).toBe(50);
  });

  it("should reset preferences", () => {
    preferences.setTheme("light");
    preferences.setLanguage("vi");
    preferences.setFontSize(16);
    preferences.reset();
    expect(preferences.getTheme()).toBe("dark");
    expect(preferences.getLanguage()).toBe("en");
    expect(preferences.getFontSize()).toBe(14);
  });

  it("should clone preferences", () => {
    preferences.setTheme("light");
    preferences.setLanguage("vi");
    const cloned = preferences.clone();
    expect(cloned.getTheme()).toBe("light");
    expect(cloned.getLanguage()).toBe("vi");
  });
});
