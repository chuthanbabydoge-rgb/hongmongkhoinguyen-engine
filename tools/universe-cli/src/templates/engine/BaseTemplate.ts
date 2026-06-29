import fs from "node:fs";
import path from "node:path";

export interface TemplateStructure {
  [key: string]: string | TemplateStructure | null;
}

export abstract class BaseTemplate {
  abstract readonly name: string;
  abstract readonly description: string;

  init(outputDirectory: string): void {
    if (fs.existsSync(outputDirectory)) {
      throw new Error(`Project directory already exists: ${outputDirectory}`);
    }

    fs.mkdirSync(outputDirectory, { recursive: true });
    this.createStructure(outputDirectory, this.structure());
  }

  protected abstract structure(): TemplateStructure;

  private createStructure(targetPath: string, structure: TemplateStructure): void {
    for (const [entryName, entryValue] of Object.entries(structure)) {
      const entryPath = path.join(targetPath, entryName);

      if (entryValue === null) {
        fs.mkdirSync(entryPath, { recursive: true });
        continue;
      }

      if (typeof entryValue === "string") {
        fs.mkdirSync(path.dirname(entryPath), { recursive: true });
        fs.writeFileSync(entryPath, entryValue, "utf8");
        continue;
      }

      fs.mkdirSync(entryPath, { recursive: true });
      this.createStructure(entryPath, entryValue);
    }
  }
}
