import { SceneNodeImpl } from "../SceneNode.js";
import { SceneHierarchy } from "../SceneHierarchy.js";

describe("SceneHierarchy", () => {
  test("should create hierarchy", () => {
    const rootNode = new SceneNodeImpl("root", "Root");
    const hierarchy = new SceneHierarchy(rootNode);
    expect(hierarchy).toBeDefined();
  });

  test("should add child", () => {
    const rootNode = new SceneNodeImpl("root", "Root");
    const hierarchy = new SceneHierarchy(rootNode);
    const child = new SceneNodeImpl("child1", "Child1");
    const success = hierarchy.addChild("root", child);
    expect(success).toBe(true);
  });

  test("should find node", () => {
    const rootNode = new SceneNodeImpl("root", "Root");
    const hierarchy = new SceneHierarchy(rootNode);
    const child = new SceneNodeImpl("child1", "Child1");
    hierarchy.addChild("root", child);
    const found = hierarchy.findNode("child1");
    expect(found).toBeDefined();
  });
});
