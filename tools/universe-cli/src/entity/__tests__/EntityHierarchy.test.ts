import { EntityFactory } from "../EntityFactory.js";
import { EntityHierarchy } from "../EntityHierarchy.js";

describe("EntityHierarchy", () => {
  test("should create hierarchy", () => {
    const root = EntityFactory.createEmpty("root", "Root");
    const hierarchy = new EntityHierarchy(root);
    expect(hierarchy).toBeDefined();
  });

  test("should add child", () => {
    const root = EntityFactory.createEmpty("root", "Root");
    const child = EntityFactory.createEmpty("child", "Child");
    const hierarchy = new EntityHierarchy(root);
    hierarchy.addChild(root, child);
    expect(root.children.length).toBe(1);
  });

  test("should find root", () => {
    const root = EntityFactory.createEmpty("root", "Root");
    const hierarchy = new EntityHierarchy(root);
    const found = hierarchy.findRoot();
    expect(found.id).toBe(root.id);
  });

  test("should get depth", () => {
    const root = EntityFactory.createEmpty("root", "Root");
    const child = EntityFactory.createEmpty("child", "Child");
    const hierarchy = new EntityHierarchy(root);
    hierarchy.addChild(root, child);
    const depth = hierarchy.getDepth(child);
    expect(depth).toBe(1);
  });
});
