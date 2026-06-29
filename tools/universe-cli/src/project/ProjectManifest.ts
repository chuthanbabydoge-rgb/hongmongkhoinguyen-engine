import fs from "node:fs";
import path from "node:path";
import { Project } from "./Project.js";

export interface ProjectManifest {
  name: string;
  displayName: string;
  version: string;
  framework: string;
  engine: string;
  workspace: string;
  runtime: string;
  plugins?: string[];
  packages?: string[];
  modules?: string[];
  assets: string;
  build: string;
}

export type ProjectType = "game" | "application" | "education" | "business" | "simulation" | "metaverse" | "digitaltwin" | "vr" | "ar" | "xr" | "mobile" | "desktop" | "web" | "service" | "custom";

export class ProjectManifestParser {
  static parse(filePath: string): ProjectManifest | null {
    try {
      const content = fs.readFileSync(filePath, "utf8");
      return JSON.parse(content) as ProjectManifest;
    } catch (error) {
      console.error(`Failed to parse project manifest: ${(error as Error).message}`);
      return null;
    }
  }

  static stringify(manifest: ProjectManifest): string {
    return JSON.stringify(manifest, null, 2);
  }

  static toProject(manifest: ProjectManifest, projectPath: string): Project {
    return {
      id: manifest.name,
      name: manifest.name,
      displayName: manifest.displayName,
      version: manifest.version,
      type: "game",
      framework: manifest.framework,
      engine: manifest.engine,
      workspace: manifest.workspace,
      runtime: manifest.runtime,
      plugins: manifest.plugins ?? [],
      packages: manifest.packages ?? [],
      modules: manifest.modules ?? [],
      assets: manifest.assets,
      build: manifest.build,
      state: "created",
      path: projectPath,
      createdAt: Date.now()
    };
  }
}
