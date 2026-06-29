import { EntityValidator } from "../EntityValidator.js";
import { EntityFactory } from "../EntityFactory.js";

describe("EntityValidator", () => {
  test("should create validator", () => {
    const validator = new EntityValidator();
    expect(validator).toBeDefined();
  });

  test("should validate hierarchy", () => {
    const validator = new EntityValidator();
    const entity = EntityFactory.createEmpty("test", "Test");
    const result = validator.validateHierarchy(entity);
    expect(result.valid).toBe(true);
  });

  test("should validate components", () => {
    const validator = new EntityValidator();
    const entity = EntityFactory.createEmpty("test", "Test");
    const result = validator.validateComponents(entity);
    expect(result.valid).toBe(true);
  });

  test("should validate transform", () => {
    const validator = new EntityValidator();
    const entity = EntityFactory.createEmpty("test", "Test");
    const result = validator.validateTransform(entity);
    expect(result.valid).toBe(true);
  });

  test("should validate entity", () => {
    const validator = new EntityValidator();
    const entity = EntityFactory.createEmpty("test", "Test");
    const result = validator.validateEntity(entity);
    expect(result.valid).toBe(true);
  });
});
