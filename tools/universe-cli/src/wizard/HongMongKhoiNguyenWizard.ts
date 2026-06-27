import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadTemplate } from "../filesystem/template.js";

export interface HongMongKhoiNguyenTemplate {
  name: string;
  description: string;
  services: string[];
  engines: string[];
  plugins: string[];
  sdk: string[];
}

export class HongMongKhoiNguyenWizard {
  private rootDir = path.dirname(fileURLToPath(import.meta.url));
  private templateDir: string;
  private outputDir: string;

  constructor(options?: { outputDir?: string; templateDir?: string }) {
    this.outputDir = options?.outputDir ? path.resolve(options.outputDir) : process.cwd();
    const defaultTemplateDir = options?.templateDir
      ? path.resolve(options.templateDir)
      : path.join(this.rootDir, "..", "templates");

    if (fs.existsSync(defaultTemplateDir)) {
      this.templateDir = defaultTemplateDir;
    } else {
      const fallbackTemplateDir = path.join(this.rootDir, "..", "..", "src", "templates");
      this.templateDir = fs.existsSync(fallbackTemplateDir) ? fallbackTemplateDir : defaultTemplateDir;
    }
  }

  async initializeProject(projectName: string, templateName?: string) {
    const template = this.loadTemplateConfig(templateName ?? "mmorpg");
    const projectDir = path.join(this.outputDir, projectName);

    this.ensureDirectory(projectDir);
    this.writeProjectManifest(projectDir, projectName, template);
    this.writeTemplateSummary(projectDir, template);
    this.writeStructureFiles(projectDir, template);

    console.log(`Initialized project ${projectName} with template ${template.name}`);
    console.log(`Created ${projectDir}`);
  }

  private loadTemplateConfig(templateName: string): HongMongKhoiNguyenTemplate {
    const filePath = path.join(this.templateDir, `${templateName}.json`);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Template '${templateName}' not found. Available templates: ${this.availableTemplates().join(", ")}`);
    }

    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw) as HongMongKhoiNguyenTemplate;
  }

  private availableTemplates(): string[] {
    return fs.readdirSync(this.templateDir)
      .filter((name) => name.endsWith(".json"))
      .map((name) => path.basename(name, ".json"));
  }

  private ensureDirectory(dir: string) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  private writeProjectManifest(projectDir: string, projectName: string, template: HongMongKhoiNguyenTemplate) {
    const pkg = {
      name: projectName,
      version: "0.1.0",
      private: true,
      description: template.description,
      scripts: {
        dev: "echo 'Start development server'",
        build: "echo 'Build project'"
      },
      dependencies: {},
      devDependencies: {}
    };

    fs.writeFileSync(path.join(projectDir, "package.json"), JSON.stringify(pkg, null, 2));
  }

  private writeTemplateSummary(projectDir: string, template: HongMongKhoiNguyenTemplate) {
    const lines = [
      `# ${template.name}`,
      "",
      template.description,
      "",
      "## Included components",
      "",
      `- Services: ${template.services.join(", ")}`,
      `- Engines: ${template.engines.join(", ")}`,
      `- Plugins: ${template.plugins.join(", ")}`,
      `- SDKs: ${template.sdk.join(", ")}`
    ];

    fs.writeFileSync(path.join(projectDir, "TEMPLATE.md"), lines.join("\n"));
  }

  private writeStructureFiles(projectDir: string, template: HongMongKhoiNguyenTemplate) {
    const servicesDir = path.join(projectDir, "services");
    const enginesDir = path.join(projectDir, "engines");
    const pluginsDir = path.join(projectDir, "plugins");
    const sdkDir = path.join(projectDir, "sdk");

    this.ensureDirectory(servicesDir);
    this.ensureDirectory(enginesDir);
    this.ensureDirectory(pluginsDir);
    this.ensureDirectory(sdkDir);

    template.services.forEach((service) => {
      fs.writeFileSync(path.join(servicesDir, `${service}.md`), `# Service: ${service}\n`);
    });

    template.engines.forEach((engine) => {
      fs.writeFileSync(path.join(enginesDir, `${engine}.md`), `# Engine: ${engine}\n`);
    });

    template.plugins.forEach((plugin) => {
      fs.writeFileSync(path.join(pluginsDir, `${plugin}.md`), `# Plugin: ${plugin}\n`);
    });

    template.sdk.forEach((sdk) => {
      fs.writeFileSync(path.join(sdkDir, `${sdk}.md`), `# SDK: ${sdk}\n`);
    });
  }
}
