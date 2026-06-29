import { Template, TemplateStructure } from "./Template.js";
import { TemplateType } from "./TemplateManifest.js";
import fs from "node:fs";
import path from "node:path";

export class TemplateFactory {
  static create(config: {
    id: string;
    name: string;
    description: string;
    category: string;
    version: string;
    author: string;
    icon: string;
    supportedPlatforms: string[];
    tags: string[];
    type: TemplateType;
    structure: (projectName: string) => TemplateStructure;
  }): Template {
    return {
      ...config,
      create(outputDirectory: string, projectName: string): void {
        if (fs.existsSync(outputDirectory)) {
          throw new Error(`Project directory already exists: ${outputDirectory}`);
        }

        fs.mkdirSync(outputDirectory, { recursive: true });
        const writeEntries = (dir: string, entries: TemplateStructure): void => {
          for (const [name, value] of Object.entries(entries)) {
            const destination = path.join(dir, name);
            if (value === null) {
              fs.mkdirSync(destination, { recursive: true });
              continue;
            }
            if (typeof value === "string") {
              fs.mkdirSync(path.dirname(destination), { recursive: true });
              fs.writeFileSync(destination, value, "utf8");
              continue;
            }
            fs.mkdirSync(destination, { recursive: true });
            writeEntries(destination, value);
          }
        };

        writeEntries(outputDirectory, config.structure(projectName));
        const manifestPath = path.join(outputDirectory, "hmk-project.json");
        fs.writeFileSync(manifestPath, JSON.stringify({
          name: projectName,
          displayName: projectName,
          version: "1.0.0",
          framework: config.type,
          engine: ">=1.0.0",
          workspace: "default",
          runtime: "runtime",
          plugins: [],
          packages: [],
          modules: [],
          assets: "assets",
          build: "build"
        }, null, 2), "utf8");
      },
      validate(outputDirectory: string): boolean {
        return fs.existsSync(outputDirectory);
      },
      postCreate(outputDirectory: string): void {
        // no-op default
      }
    };
  }
}
