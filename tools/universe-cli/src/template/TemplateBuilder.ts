import fs from "node:fs";
import path from "node:path";
import { FrameworkManager } from "../framework/FrameworkManager.js";
import { ProjectManager } from "../project/ProjectManager.js";
import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { EventManager } from "../events/EventManager.js";
import { Container } from "../container/Container.js";
import { Template } from "./Template.js";

export class TemplateBuilder {
  constructor(
    private readonly frameworkManager: FrameworkManager,
    private readonly projectManager: ProjectManager,
    private readonly runtimeManager: RuntimeManager,
    private readonly packageManager: PackageManager,
    private readonly pluginManager: PluginManager,
    private readonly configurationManager: ConfigurationManager,
    private readonly workspaceManager: WorkspaceManager,
    private readonly container: Container,
    private readonly eventBus: ReturnType<typeof EventManager.getInstance>
  ) {}

  async generate(template: Template, projectName: string, outputPath: string): Promise<boolean> {
    try {
      template.create(outputPath, projectName);
      template.postCreate?.(outputPath);
      return true;
    } catch (error) {
      console.error(`Failed to generate project from template: ${(error as Error).message}`);
      return false;
    }
  }
}
