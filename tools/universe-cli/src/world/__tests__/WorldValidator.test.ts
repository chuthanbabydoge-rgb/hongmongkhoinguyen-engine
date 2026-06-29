import { WorldValidator } from "../WorldValidator.js";
import { WorldFactory } from "../WorldFactory.js";

describe("WorldValidator", () => {
  test("should create validator", () => {
    const validator = new WorldValidator();
    expect(validator).toBeDefined();
  });

  test("should validate streaming", () => {
    const validator = new WorldValidator();
    const world = WorldFactory.createEmpty("TestWorld", "Test World");
    const result = validator.validateStreaming(world);
    expect(result.valid).toBe(true);
  });

  test("should validate partition", () => {
    const validator = new WorldValidator();
    const world = WorldFactory.createEmpty("TestWorld", "Test World");
    const result = validator.validatePartition(world);
    expect(result.valid).toBe(true);
  });

  test("should validate dependency", () => {
    const validator = new WorldValidator();
    const world = WorldFactory.createEmpty("TestWorld", "Test World");
    const result = validator.validateDependency(world);
    expect(result.valid).toBe(true);
  });

  test("should validate world", () => {
    const validator = new WorldValidator();
    const world = WorldFactory.createEmpty("TestWorld", "Test World");
    const result = validator.validateWorld(world);
    expect(result.valid).toBe(true);
  });
});
