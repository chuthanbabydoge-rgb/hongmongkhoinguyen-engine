import fs from "node:fs";
import path from "node:path";

export class ProjectTemplate {
  static generate(name: string, framework: string, outputPath: string): void {
    const projectDir = path.join(outputPath, name);
    if (!fs.existsSync(projectDir)) {
      fs.mkdirSync(projectDir, { recursive: true });
    }

    const manifest = {
      name: name,
      displayName: name,
      version: "1.0.0",
      framework: framework,
      engine: ">=1.0.0",
      workspace: "default",
      runtime: "runtime",
      plugins: [],
      packages: [],
      modules: [],
      assets: "assets",
      build: "build"
    };

    fs.writeFileSync(
      path.join(projectDir, "hmk-project.json"),
      JSON.stringify(manifest, null, 2)
    );

    const directories = [
      "assets/audio",
      "assets/video",
      "assets/textures",
      "assets/materials",
      "assets/meshes",
      "assets/animations",
      "assets/worlds",
      "assets/scenes",
      "assets/levels",
      "scripts",
      "configs",
      "runtime",
      "plugins",
      "packages",
      "modules",
      "tests",
      "docs",
      "build",
      "dist",
      "temp",
      "logs"
    ];

    for (const dir of directories) {
      const dirPath = path.join(projectDir, dir);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
    }

    const indexTs = `export default class ${name}Project {
  async initialize(context: unknown): Promise<void> {
    console.log('${name} Project initialized');
  }

  async open(context: unknown): Promise<void> {
    console.log('${name} Project opened');
  }

  async close(context: unknown): Promise<void> {
    console.log('${name} Project closed');
  }

  async build(context: unknown): Promise<void> {
    console.log('${name} Project built');
  }

  async dispose(): Promise<void> {
    console.log('${name} Project disposed');
  }
}
`;

    fs.writeFileSync(path.join(projectDir, "runtime", "index.ts"), indexTs);
  }
}
