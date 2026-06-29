import fs from "node:fs";
import path from "node:path";

export class FrameworkTemplate {
  static generate(name: string, type: string, outputPath: string): void {
    const templateDir = path.join(outputPath, name);
    if (!fs.existsSync(templateDir)) {
      fs.mkdirSync(templateDir, { recursive: true });
    }

    const manifest = {
      name: `@hmk/${name}`,
      displayName: `${name} Framework`,
      version: "1.0.0",
      engine: ">=1.0.0",
      type: type,
      author: "HongMongKhoiNguyen",
      entry: "dist/index.js",
      dependencies: {},
      permissions: ["runtime", "workspace", "event", "configuration"]
    };

    fs.writeFileSync(
      path.join(templateDir, "hmk-framework.json"),
      JSON.stringify(manifest, null, 2)
    );

    const srcDir = path.join(templateDir, "src");
    if (!fs.existsSync(srcDir)) {
      fs.mkdirSync(srcDir, { recursive: true });
    }

    const indexTs = `export default class ${name}Framework {
  async initialize(context: unknown): Promise<void> {
    console.log('${name} Framework initialized');
  }

  async start(context: unknown): Promise<void> {
    console.log('${name} Framework started');
  }

  async stop(context: unknown): Promise<void> {
    console.log('${name} Framework stopped');
  }

  async dispose(): Promise<void> {
    console.log('${name} Framework disposed');
  }
}
`;

    fs.writeFileSync(path.join(srcDir, "index.ts"), indexTs);
  }
}
