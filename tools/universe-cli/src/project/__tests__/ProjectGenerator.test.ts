import { ProjectGenerator } from "../ProjectGenerator.js";

describe("ProjectGenerator", () => {
  test("should register and list generators", () => {
    const generator = new ProjectGenerator();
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
    const generator = new ProjectGenerator();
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
