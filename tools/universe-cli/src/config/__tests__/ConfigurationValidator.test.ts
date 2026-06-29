import { ConfigurationValidator } from "../ConfigurationValidator.js";
import { ConfigurationSchema } from "../ConfigurationSchema.js";

describe("ConfigurationValidator", () => {
  test("should validate required field", () => {
    const validator = new ConfigurationValidator();
    const schema: ConfigurationSchema = {
      requiredField: { type: "string", required: true }
    };
    const result = validator.validate({}, schema);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Required field 'requiredField' is missing");
  });

  test("should validate type", () => {
    const validator = new ConfigurationValidator();
    const schema: ConfigurationSchema = {
      numberField: { type: "number" }
    };
    const result = validator.validate({ numberField: "not a number" }, schema);
    expect(result.valid).toBe(false);
  });

  test("should validate enum", () => {
    const validator = new ConfigurationValidator();
    const schema: ConfigurationSchema = {
      enumField: { type: "string", enum: ["a", "b", "c"] }
    };
    const result = validator.validate({ enumField: "d" }, schema);
    expect(result.valid).toBe(false);
  });

  test("should apply default value", () => {
    const validator = new ConfigurationValidator();
    const schema: ConfigurationSchema = {
      fieldWithDefault: { type: "string", default: "default" }
    };
    const data: Record<string, unknown> = {};
    validator.validate(data, schema);
    expect(data.fieldWithDefault).toBe("default");
  });

  test("should validate pattern", () => {
    const validator = new ConfigurationValidator();
    const schema: ConfigurationSchema = {
      emailField: { type: "string", pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ }
    };
    const result = validator.validate({ emailField: "invalid" }, schema);
    expect(result.valid).toBe(false);
  });
});
