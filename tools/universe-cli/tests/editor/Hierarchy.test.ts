import { describe, it, expect, beforeEach } from "vitest";
import { HierarchyWindow } from "../../src/editor/HierarchyWindow.js";

describe("HierarchyWindow", () => {
  let hierarchy: HierarchyWindow;

  beforeEach(() => {
    hierarchy = new HierarchyWindow();
  });

  it("should create hierarchy window", () => {
    expect(hierarchy).toBeDefined();
    expect(hierarchy.getId()).toBe("hierarchy");
  });

  it("should add item", () => {
    hierarchy.addItem({
      id: "entity1",
      name: "Entity 1",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    expect(hierarchy.getItem("entity1")).toBeDefined();
  });

  it("should remove item", () => {
    hierarchy.addItem({
      id: "entity1",
      name: "Entity 1",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    hierarchy.removeItem("entity1");
    expect(hierarchy.getItem("entity1")).toBeUndefined();
  });

  it("should get items", () => {
    hierarchy.addItem({
      id: "entity1",
      name: "Entity 1",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    const items = hierarchy.getItems();
    expect(items.length).toBe(1);
  });

  it("should rename item", () => {
    hierarchy.addItem({
      id: "entity1",
      name: "Entity 1",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    hierarchy.renameItem("entity1", "New Name");
    expect(hierarchy.getItem("entity1")?.name).toBe("New Name");
  });

  it("should duplicate item", () => {
    hierarchy.addItem({
      id: "entity1",
      name: "Entity 1",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    const newId = hierarchy.duplicateItem("entity1");
    expect(newId).toBe("entity1_copy");
    expect(hierarchy.getItem(newId)).toBeDefined();
  });

  it("should reparent item", () => {
    hierarchy.addItem({
      id: "parent",
      name: "Parent",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    hierarchy.addItem({
      id: "child",
      name: "Child",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    hierarchy.reparentItem("child", "parent");
    expect(hierarchy.getItem("child")?.parentId).toBe("parent");
  });

  it("should expand item", () => {
    hierarchy.addItem({
      id: "entity1",
      name: "Entity 1",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    hierarchy.expandItem("entity1");
    expect(hierarchy.getItem("entity1")?.expanded).toBe(true);
  });

  it("should collapse item", () => {
    hierarchy.addItem({
      id: "entity1",
      name: "Entity 1",
      type: "entity",
      parentId: null,
      children: [],
      expanded: true
    });
    hierarchy.collapseItem("entity1");
    expect(hierarchy.getItem("entity1")?.expanded).toBe(false);
  });

  it("should toggle expansion", () => {
    hierarchy.addItem({
      id: "entity1",
      name: "Entity 1",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    hierarchy.toggleExpansion("entity1");
    expect(hierarchy.getItem("entity1")?.expanded).toBe(true);
  });

  it("should set search query", () => {
    hierarchy.setSearchQuery("test");
    expect(hierarchy.getSearchQuery()).toBe("test");
  });

  it("should filter items by search", () => {
    hierarchy.addItem({
      id: "entity1",
      name: "Test Entity",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    hierarchy.addItem({
      id: "entity2",
      name: "Other Entity",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    hierarchy.setSearchQuery("test");
    const filtered = hierarchy.getFilteredItems();
    expect(filtered.length).toBe(1);
    expect(filtered[0].name).toBe("Test Entity");
  });

  it("should clear hierarchy", () => {
    hierarchy.addItem({
      id: "entity1",
      name: "Entity 1",
      type: "entity",
      parentId: null,
      children: [],
      expanded: false
    });
    hierarchy.clear();
    expect(hierarchy.getItems().length).toBe(0);
  });
});
