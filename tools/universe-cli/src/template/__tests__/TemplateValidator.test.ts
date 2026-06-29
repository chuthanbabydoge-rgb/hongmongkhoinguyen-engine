import { TemplateValidator } from "../TemplateValidator.js";
import { Template } from "../Template.js";

describe("TemplateValidator", () => {
  test("should validate valid template", () => {
    const validator = new TemplateValidator();
    const template: Template = {
      id: "my-template",
      name: "My Template",
      description: "A template",
      category: "Game",
      version: "1.0.0",
      author: "Test",
      icon: "🧩",
      supportedPlatforms: ["web"],
      tags: ["test"],
      create: () => {},
      validate: () => true,
      postCreate: () => {}
    };
    const result = validator.validateTemplate(template);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test("should reject invalid template", () => {
    const validator = new TemplateValidator();
    const template: Template = {
      id: "",
      name: "",
      description: "",
      category: "",
      version: "",
      author: "",
      icon: "",
      supportedPlatforms: [],
      tags: [],
      create: () => {},
      validate: () => true,
      postCreate: () => {}
    };
    const result = validator.validateTemplate(template);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});
