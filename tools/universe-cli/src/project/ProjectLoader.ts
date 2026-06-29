import fs from "node:fs";
import path from "node:path";
import { Project } from "./Project.js";
import { ProjectManifestParser, ProjectManifest } from "./ProjectManifest.js";

export class ProjectLoader {
  constructor(private readonly projectRoot: string) {}

  load(projectPath: string): Project | null {
    const manifestPath = path.join(projectPath, "hmk-project.json");
    if (!fs.existsSync(manifestPath)) {
      return null;
    }

    const manifest = ProjectManifestParser.parse(manifestPath);
    if (!manifest) {
      return null;
    }

    return ProjectManifestParser.toProject(manifest, projectPath);
  }

  loadAll(): Project[] {
    const projects: Project[] = [];

    if (!fs.existsSync(this.projectRoot)) {
      return projects;
    }

    const entries = fs.readdirSync(this.projectRoot, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith(".")) {
        const projectPath = path.join(this.projectRoot, entry.name);
        const project = this.load(projectPath);
        if (project) {
          projects.push(project);
        }
      }
    }

    return projects;
  }

  async loadAPI(project: Project): Promise<unknown> {
    const entryPath = path.join(project.path, "runtime", "index.js");
    if (!fs.existsSync(entryPath)) {
      return null;
    }

    try {
      const module = await import(entryPath);
      return module.default ?? module;
    } catch (error) {
      console.error(`Failed to load project API: ${(error as Error).message}`);
      return null;
    }
  }
}
