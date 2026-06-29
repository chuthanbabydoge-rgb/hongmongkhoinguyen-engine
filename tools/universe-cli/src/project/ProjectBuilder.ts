import fs from "node:fs";
import path from "node:path";
import { FrameworkManager } from "../framework/FrameworkManager.js";
import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { EventManager } from "../events/EventManager.js";
import { Container } from "../container/Container.js";
import { Project } from "./Project.js";

export class ProjectBuilder {
  constructor(
    private readonly frameworkManager: FrameworkManager,
    private readonly runtimeManager: RuntimeManager,
    private readonly packageManager: PackageManager,
    private readonly pluginManager: PluginManager,
    private readonly configurationManager: ConfigurationManager,
    private readonly workspaceManager: WorkspaceManager,
    private readonly container: Container,
    private readonly eventBus: ReturnType<typeof EventManager.getInstance>
  ) {}

  async build(project: Project): Promise<boolean> {
    const distPath = path.join(project.path, "dist");
    if (!fs.existsSync(distPath)) {
      fs.mkdirSync(distPath, { recursive: true });
    }

    this.eventBus.emit("project.build.started", { projectId: project.id }, "ProjectBuilder");

    try {
      const framework = this.frameworkManager.info(project.framework);
      if (framework) {
        await this.frameworkManager.initialize(project.framework);
        await this.frameworkManager.start(project.framework);
      }

      await this.runtimeManager.start();

      const buildPath = path.join(project.path, project.build);
      if (fs.existsSync(buildPath)) {
        this.copyDirectory(buildPath, distPath);
      }

      this.eventBus.emit("project.build.finished", { projectId: project.id, success: true }, "ProjectBuilder");
      return true;
    } catch (error) {
      this.eventBus.emit("project.build.finished", { projectId: project.id, success: false, error: (error as Error).message }, "ProjectBuilder");
      return false;
    }
  }

  async clean(project: Project): Promise<boolean> {
    const distPath = path.join(project.path, "dist");
    const tempPath = path.join(project.path, "temp");

    if (fs.existsSync(distPath)) {
      fs.rmSync(distPath, { recursive: true, force: true });
    }

    if (fs.existsSync(tempPath)) {
      fs.rmSync(tempPath, { recursive: true, force: true });
    }

    this.eventBus.emit("project.cleaned", { projectId: project.id }, "ProjectBuilder");
    return true;
  }

  private copyDirectory(src: string, dest: string): void {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }

    const entries = fs.readdirSync(src, { withFileTypes: true });
    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);

      if (entry.isDirectory()) {
        this.copyDirectory(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
}
