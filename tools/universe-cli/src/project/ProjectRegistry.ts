import { Project } from "./Project.js";

export class ProjectRegistry {
  private projects = new Map<string, Project>();

  register(project: Project): void {
    this.projects.set(project.id, project);
  }

  unregister(projectId: string): boolean {
    return this.projects.delete(projectId);
  }

  get(projectId: string): Project | undefined {
    return this.projects.get(projectId);
  }

  getByName(name: string): Project | undefined {
    for (const project of this.projects.values()) {
      if (project.name === name) {
        return project;
      }
    }
    return undefined;
  }

  getAll(): Project[] {
    return Array.from(this.projects.values());
  }

  has(projectId: string): boolean {
    return this.projects.has(projectId);
  }

  hasName(name: string): boolean {
    return this.getByName(name) !== undefined;
  }

  clear(): void {
    this.projects.clear();
  }
}
