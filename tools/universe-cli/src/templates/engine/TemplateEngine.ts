import path from "node:path";
import { fileURLToPath } from "node:url";
import { TemplateLoader } from "./TemplateLoader.js";
import { TemplateRegistry } from "./registry/TemplateRegistry.js";
import { BaseTemplate } from "./BaseTemplate.js";

export class TemplateEngine {
  private registry = new TemplateRegistry();

  private constructor(private readonly templateRoot: string) {}

  static async create(templateRoot?: string): Promise<TemplateEngine> {
    const defaultRoot = templateRoot ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "templates");
    const engine = new TemplateEngine(defaultRoot);
    const loader = new TemplateLoader(engine.templateRoot);
    const templates = await loader.loadTemplates();
    templates.forEach((template) => engine.registry.register(template));
    return engine;
  }

  init(templateName: string, outputDirectory: string): void {
    const template = this.registry.get(templateName);
    if (!template) {
      const supported = this.registry.list().join(", ");
      throw new Error(`Template '${templateName}' not found. Available templates: ${supported}`);
    }

    template.init(outputDirectory);
  }

  listTemplates(): string[] {
    return this.registry.list();
  }
}
