import fs from "node:fs";
import path from "node:path";

export interface EngineConfigOptions {
  workspaceRoot: string;
}

export interface EngineConfigData {
  projectRoot?: string;
  templatesPath?: string;
  pluginPath?: string;
  sdkPath?: string;
  workspaceFile?: string;
}

export class EngineConfig {
  private config: EngineConfigData = {};

  constructor(private readonly options: EngineConfigOptions) {
    this.loadConfig();
  }

  get workspaceRoot(): string {
    return this.options.workspaceRoot;
  }

  get projectRoot(): string {
    return this.config.projectRoot ?? this.workspaceRoot;
  }

  get templatesPath(): string {
    return this.config.templatesPath ?? path.join(this.workspaceRoot, "src", "templates");
  }

  get pluginPath(): string {
    return this.config.pluginPath ?? path.join(this.workspaceRoot, "plugins");
  }

  get sdkPath(): string {
    return this.config.sdkPath ?? path.join(this.workspaceRoot, "packages");
  }

  get workspaceFile(): string {
    return this.config.workspaceFile ?? path.join(this.workspaceRoot, "workspace.json");
  }

  private loadConfig(): void {
    const configFile = path.join(this.workspaceRoot, "hongmongkhoinguyen.config.json");
    if (!fs.existsSync(configFile)) {
      return;
    }

    try {
      const raw = fs.readFileSync(configFile, "utf8");
      this.config = JSON.parse(raw) as EngineConfigData;
    } catch {
      throw new Error(`Unable to read engine config from ${configFile}`);
    }
  }
}
