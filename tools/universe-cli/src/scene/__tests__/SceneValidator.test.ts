import { SceneNodeImpl } from "../SceneNode.js";
import { SceneValidator } from "../SceneValidator.js";
import { SceneFactory } from "../SceneFactory.js";

describe("SceneValidator", () => {
  test("should create validator", () => {
    const validator = new SceneValidator();
    expect(validator).toBeDefined();
  });

  test("should validate hierarchy", () => {
    const validator = new SceneValidator();
    const rootNode = new SceneNodeImpl("root", "Root");
    const result = validator.validateHierarchy(rootNode);
    expect(result.valid).toBe(true);
  });

  test("should validate components", () => {
    const validator = new SceneValidator();
    const node = new SceneNodeImpl("node1", "Node1");
    const result = validator.validateComponents(node);
    expect(result.valid).toBe(true);
  });

  test("should validate scene", () => {
    const validator = new SceneValidator();
    const scene = SceneFactory.createEmpty("TestScene");
    const result = validator.validateScene(scene);
    expect(result.valid).toBe(true);
  });
});
