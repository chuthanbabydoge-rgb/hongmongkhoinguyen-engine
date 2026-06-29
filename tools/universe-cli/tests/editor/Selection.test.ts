import { describe, it, expect, beforeEach } from "vitest";
import { SelectionManager } from "../../src/editor/SelectionManager.js";

describe("SelectionManager", () => {
  let selection: SelectionManager;

  beforeEach(() => {
    selection = new SelectionManager();
  });

  it("should create selection manager", () => {
    expect(selection).toBeDefined();
  });

  it("should select entity", () => {
    selection.selectEntity("entity1");
    expect(selection.getSelectedEntities()).toContain("entity1");
  });

  it("should deselect entity", () => {
    selection.selectEntity("entity1");
    selection.deselectEntity("entity1");
    expect(selection.getSelectedEntities()).not.toContain("entity1");
  });

  it("should toggle entity selection", () => {
    selection.toggleEntity("entity1");
    expect(selection.getSelectedEntities()).toContain("entity1");
    selection.toggleEntity("entity1");
    expect(selection.getSelectedEntities()).not.toContain("entity1");
  });

  it("should get selected entities", () => {
    selection.selectEntity("entity1");
    selection.selectEntity("entity2");
    const entities = selection.getSelectedEntities();
    expect(entities.length).toBe(2);
  });

  it("should clear entities", () => {
    selection.selectEntity("entity1");
    selection.clearEntities();
    expect(selection.getSelectedEntities().length).toBe(0);
  });

  it("should select scene", () => {
    selection.selectScene("scene1");
    expect(selection.getSelectedScenes()).toContain("scene1");
  });

  it("should deselect scene", () => {
    selection.selectScene("scene1");
    selection.deselectScene("scene1");
    expect(selection.getSelectedScenes()).not.toContain("scene1");
  });

  it("should get selected scenes", () => {
    selection.selectScene("scene1");
    selection.selectScene("scene2");
    const scenes = selection.getSelectedScenes();
    expect(scenes.length).toBe(2);
  });

  it("should clear scenes", () => {
    selection.selectScene("scene1");
    selection.clearScenes();
    expect(selection.getSelectedScenes().length).toBe(0);
  });

  it("should select asset", () => {
    selection.selectAsset("asset1");
    expect(selection.getSelectedAssets()).toContain("asset1");
  });

  it("should deselect asset", () => {
    selection.selectAsset("asset1");
    selection.deselectAsset("asset1");
    expect(selection.getSelectedAssets()).not.toContain("asset1");
  });

  it("should get selected assets", () => {
    selection.selectAsset("asset1");
    selection.selectAsset("asset2");
    const assets = selection.getSelectedAssets();
    expect(assets.length).toBe(2);
  });

  it("should clear assets", () => {
    selection.selectAsset("asset1");
    selection.clearAssets();
    expect(selection.getSelectedAssets().length).toBe(0);
  });

  it("should check if has selection", () => {
    expect(selection.hasSelection()).toBe(false);
    selection.selectEntity("entity1");
    expect(selection.hasSelection()).toBe(true);
  });

  it("should get selection count", () => {
    selection.selectEntity("entity1");
    selection.selectScene("scene1");
    selection.selectAsset("asset1");
    expect(selection.getSelectionCount()).toBe(3);
  });

  it("should clear all", () => {
    selection.selectEntity("entity1");
    selection.selectScene("scene1");
    selection.selectAsset("asset1");
    selection.clear();
    expect(selection.getSelectionCount()).toBe(0);
  });
});
