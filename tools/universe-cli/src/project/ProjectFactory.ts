import { Project } from "./Project.js";
import { ProjectType } from "./ProjectManifest.js";

export class ProjectFactory {
  static create(config: {
    id: string;
    name: string;
    displayName: string;
    version: string;
    type: ProjectType;
    framework: string;
    engine: string;
    workspace: string;
    runtime: string;
    plugins?: string[];
    packages?: string[];
    modules?: string[];
    assets: string;
    build: string;
    path: string;
  }): Project {
    return {
      id: config.id,
      name: config.name,
      displayName: config.displayName,
      version: config.version,
      type: config.type,
      framework: config.framework,
      engine: config.engine,
      workspace: config.workspace,
      runtime: config.runtime,
      plugins: config.plugins ?? [],
      packages: config.packages ?? [],
      modules: config.modules ?? [],
      assets: config.assets,
      build: config.build,
      state: "created",
      path: config.path,
      createdAt: Date.now()
    };
  }
}
