import { ProjectValidator } from "../ProjectValidator.js";
import { Project } from "../Project.js";

describe("ProjectValidator", () => {
  test("should validate valid project", () => {
    const validator = new ProjectValidator();
    const project: Project = {
      id: "my-project",
      name: "my-project",
      displayName: "My Project",
      version: "1.0.0",
      type: "game",
      framework: "mmorpg",
      engine: ">=1.0.0",
      workspace: "default",
      runtime: "runtime",
      plugins: [],
      packages: [],
      modules: [],
      assets: "assets",
      build: "build",
      state: "created",
      path: "/path/to/project",
      createdAt: Date.now()
    };
    const result = validator.validateProject(project);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test("should reject invalid project", () => {
    const validator = new ProjectValidator();
    const project: Project = {
      id: "",
      name: "",
      displayName: "",
      version: "",
      type: "game",
      framework: "",
      engine: "",
      workspace: "",
      runtime: "",
      plugins: [],
      packages: [],
      modules: [],
      assets: "",
      build: "",
      state: "created",
      path: "",
      createdAt: Date.now()
    };
    const result = validator.validateProject(project);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});
