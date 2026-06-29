import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { BaseTemplate } from "./BaseTemplate.js";

export class TemplateLoader {
  constructor(private readonly templateRoot: string) {}

  async loadTemplates(): Promise<BaseTemplate[]> {
    const entries = fs.readdirSync(this.templateRoot, { withFileTypes: true });
    const loaderPromises = entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => this.loadTemplate(entry.name));

    return Promise.all(loaderPromises);
  }

  private async loadTemplate(name: string): Promise<BaseTemplate> {
    const templatePath = path.join(this.templateRoot, name);
    const modulePath = this.getTemplateModulePath(templatePath);

    if (!modulePath) {
      throw new Error(`Template implementation is missing for '${name}'. Expected index.ts or index.js in ${templatePath}`);
    }

    const moduleUrl = pathToFileURL(modulePath).href;
    const imported = await import(moduleUrl);
    const TemplateClass = imported.default;

    if (!TemplateClass) {
      throw new Error(`Template module ${modulePath} must export a default class.`);
    }

    const templateInstance = new TemplateClass();

    if (!(templateInstance instanceof BaseTemplate)) {
      throw new Error(`Template ${name} must extend BaseTemplate.`);
    }

    return templateInstance;
  }

  private getTemplateModulePath(templatePath: string): string | undefined {
    const tsPath = path.join(templatePath, "index.ts");
    const jsPath = path.join(templatePath, "index.js");

    if (fs.existsSync(tsPath)) {
      return tsPath;
    }

    if (fs.existsSync(jsPath)) {
      return jsPath;
    }

    return undefined;
  }
}
