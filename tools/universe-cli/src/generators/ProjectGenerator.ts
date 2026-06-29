import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

import { BaseGenerator } from "./base/BaseGenerator.js";
import { mkdir } from "../filesystem/mkdir.js";
import { write } from "../filesystem/write.js";
import { TemplateEngine } from "../core/template.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface ProjectOptions {
  output: string;
  suffix: string;
  readmeTitle: string;
}

export class ProjectBuilder {
  private template = new TemplateEngine();

  generate(
    name: string,
    options: ProjectOptions,
    cwd = process.cwd()
  ): void {
    const ClassName = name.charAt(0).toUpperCase() + name.slice(1);
    const EntityName = `${ClassName}${options.suffix}`;
    const projectRoot = path.join(
      cwd,
      "../../",
      options.output,
      `${name}-${options.suffix.toLowerCase()}`
    );

    mkdir(projectRoot);
    mkdir(path.join(projectRoot, "src"));
    mkdir(path.join(projectRoot, "tests"));

    const entityTpl = fs.readFileSync(
      path.join(__dirname, "../templates/Entity.tpl.ts"),
      "utf8"
    );

    const indexTpl = fs.readFileSync(
      path.join(__dirname, "../templates/index.tpl.ts"),
      "utf8"
    );

    const readmeTpl = fs.readFileSync(
      path.join(__dirname, "../templates/README.tpl.md"),
      "utf8"
    );

    const entityContent = this.template.render(entityTpl, {
      ClassName,
      EntityName,
      ReadmeTitle: options.readmeTitle
    });

    const indexContent = this.template.render(indexTpl, {
      EntityName
    });

    const readmeContent = this.template.render(readmeTpl, {
      ClassName,
      EntityName,
      ReadmeTitle: options.readmeTitle
    });

    write(path.join(projectRoot, "README.md"), readmeContent);
    write(path.join(projectRoot, "src", "index.ts"), indexContent);
    write(path.join(projectRoot, "src", `${EntityName}.ts`), entityContent);

    console.log("✅ Generated");
  }
}

export class ProjectGenerator extends BaseGenerator {
  readonly type = "project";
  private builder = new ProjectBuilder();

  generate(name: string): void {
    this.builder.generate(name, {
      output: "projects",
      suffix: "Project",
      readmeTitle: "Project"
    });
  }
}
