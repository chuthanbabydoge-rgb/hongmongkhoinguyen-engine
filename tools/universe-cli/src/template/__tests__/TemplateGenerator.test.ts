import { TemplateGenerator } from "../TemplateGenerator.js";

describe("TemplateGenerator", () => {
  test("should register and list generators", () => {
    const generator = new TemplateGenerator();
    const config = {
      name: "test-generator",
      type: "test",
      template: "test-template"
    };
    generator.registerGenerator(config);
    const generators = generator.list();
    expect(generators).toContain(config);
  });

  test("should unregister generator", () => {
    const generator = new TemplateGenerator();
    const config = {
      name: "test-generator",
      type: "test",
      template: "test-template"
    };
    generator.registerGenerator(config);
    generator.unregisterGenerator("test-generator");
    const generators = generator.list();
    expect(generators).not.toContain(config);
  });
});
