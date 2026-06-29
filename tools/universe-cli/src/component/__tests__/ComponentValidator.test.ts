import { ComponentValidator } from "../ComponentValidator.js";
import { Component, createComponentId } from "../Component.js";

describe("ComponentValidator", () => {
  test("should create validator", () => {
    const validator = new ComponentValidator();
    expect(validator).toBeDefined();
  });

  test("should validate valid component", () => {
    const validator = new ComponentValidator();
    const component: Component = {
      id: createComponentId(),
      type: "Transform",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    const result = validator.validate(component);
    expect(result.valid).toBe(true);
  });

  test("should validate invalid component", () => {
    const validator = new ComponentValidator();
    const component: Component = {
      id: "",
      type: "",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    const result = validator.validate(component);
    expect(result.valid).toBe(false);
  });

  test("should validate data with schema", () => {
    const validator = new ComponentValidator();
    const component: Component = {
      id: createComponentId(),
      type: "Transform",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    const schema = {
      position: { type: "Vector3", required: true }
    };
    const result = validator.validateData(component, schema);
    expect(result.valid).toBe(false);
  });
});
