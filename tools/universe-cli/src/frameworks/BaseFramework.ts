import fs from "node:fs";
import path from "node:path";
import { Framework, FrameworkMetadata } from "./Framework.js";

export abstract class BaseFramework implements Framework {
  abstract id: string;
  abstract name: string;
  abstract description: string;
  abstract version: string;
  abstract author: string;
  abstract category: string;
  abstract tags: string[];
  abstract modules: string[];
  abstract dependencies: string[];

  install(projectRoot: string): void {
    const frameworksDir = path.join(projectRoot, "frameworks");
    if (fs.existsSync(path.join(frameworksDir, this.id))) {
      throw new Error(`Framework already installed: ${this.id}`);
    }
    fs.mkdirSync(path.join(frameworksDir, this.id), { recursive: true });
    fs.writeFileSync(
      path.join(frameworksDir, this.id, "FRAMEWORK.md"),
      `# ${this.name}\n\n${this.description}\n`,
      "utf8"
    );
  }

  validate(projectRoot: string): boolean {
    return fs.existsSync(path.join(projectRoot, "frameworks", this.id));
  }

  postInstall(projectRoot: string): void {
    const manifestPath = path.join(projectRoot, "hongmeng.json");
    if (!fs.existsSync(manifestPath)) {
      return;
    }
    const current = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    current.framework = this.id;
    current.modules = current.modules ?? [];
    for (const moduleId of this.modules) {
      if (!current.modules.includes(moduleId)) {
        current.modules.push(moduleId);
      }
    }
    fs.writeFileSync(manifestPath, JSON.stringify(current, null, 2), "utf8");
  }
}
