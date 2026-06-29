import path from "node:path";
import { TemplateRegistry } from "./TemplateRegistry.js";
import { TemplateLoader } from "./TemplateLoader.js";
import { BuiltInTemplates } from "./BuiltInTemplates.js";
import { Template } from "./Template.js";

export class TemplateEngine {
  private registry = new TemplateRegistry();

  private constructor(private readonly templateRoots: string[]) {}

  static async create(additionalRoots: string[] = []): Promise<TemplateEngine> {
    const defaultRoots = [
      "../templates/engine/templates",
      "../../templates/engine/templates",
      "../../../templates",
      "../../../plugins/templates"
    ];
    const engine = new TemplateEngine([...defaultRoots, ...additionalRoots]);
    const loader = new TemplateLoader(engine.templateRoots);
    const registry = await loader.loadAll();

    for (const template of BuiltInTemplates) {
      registry.register(template);
    }

    engine.registry = registry;
    return engine;
  }

  getTemplate(id: string): Template | undefined {
    return this.registry.get(id);
  }

  listTemplates(): Template[] {
    return this.registry.list();
  }

  async init(projectName: string, templateId: string, outputDirectory: string): Promise<void> {
    const template = this.registry.get(templateId);
    if (!template) {
      const closest = this.registry.searchClosest(templateId);
      const errorHint = closest ? ` Did you mean '${closest}'?` : "";
      throw new Error(`Unknown template '${templateId}'.${errorHint}`);
    }

    template.create(outputDirectory, projectName);
    template.postCreate?.(outputDirectory);
  }
}
