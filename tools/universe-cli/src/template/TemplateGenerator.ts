import fs from "node:fs";
import path from "node:path";

export interface GeneratorConfig {
  name: string;
  type: string;
  template: string;
}

export class TemplateGenerator {
  private generators = new Map<string, GeneratorConfig>();

  registerGenerator(config: GeneratorConfig): void {
    this.generators.set(config.name, config);
  }

  unregisterGenerator(name: string): void {
    this.generators.delete(name);
  }

  generate(name: string, outputPath: string): void {
    const config = this.generators.get(name);
    if (!config) {
      throw new Error(`Generator not found: ${name}`);
    }

    const templatePath = path.join(__dirname, "templates", config.template);
    if (!fs.existsSync(templatePath)) {
      throw new Error(`Template not found: ${templatePath}`);
    }

    const content = fs.readFileSync(templatePath, "utf8");
    fs.writeFileSync(path.join(outputPath, `${config.name}.ts`), content);
  }

  list(): GeneratorConfig[] {
    return Array.from(this.generators.values());
  }
}
