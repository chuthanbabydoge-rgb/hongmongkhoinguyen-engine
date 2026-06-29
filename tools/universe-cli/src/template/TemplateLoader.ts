import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Template } from "./Template.js";
import { TemplateRegistry } from "./TemplateRegistry.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export class TemplateLoader {
  constructor(private readonly roots: string[]) {}

  async loadAll(): Promise<TemplateRegistry> {
    const registry = new TemplateRegistry();
    const paths = this.resolveRoots();

    for (const root of paths) {
      if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
        continue;
      }

      const entries = fs.readdirSync(root, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isDirectory()) {
          continue;
        }

        const templatePath = path.join(root, entry.name);
        const modulePath = this.findModule(templatePath);
        if (!modulePath) {
          continue;
        }

        const template = await this.importTemplate(modulePath);
        if (template) {
          registry.register(template);
        }
      }
    }

    return registry;
  }

  private resolveRoots(): string[] {
    return this.roots.map((root) => {
      if (path.isAbsolute(root)) {
        return root;
      }
      return path.resolve(__dirname, root);
    });
  }

  private findModule(templateDir: string): string | undefined {
    const candidates = ["index.ts", "index.js", "template.ts", "template.js"];
    for (const candidate of candidates) {
      const candidatePath = path.join(templateDir, candidate);
      if (fs.existsSync(candidatePath)) {
        return candidatePath;
      }
    }
    return undefined;
  }

  private async importTemplate(modulePath: string): Promise<Template | undefined> {
    const moduleUrl = pathToFileURL(modulePath).href;
    const imported = await import(moduleUrl);
    const TemplateClass = imported.default ?? imported.Template;
    if (!TemplateClass) {
      return undefined;
    }

    const template = new TemplateClass();
    if (!template.id || typeof template.create !== "function") {
      return undefined;
    }

    return template as Template;
  }
}
