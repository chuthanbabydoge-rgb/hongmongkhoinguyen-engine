import fs from "node:fs";
import path from "node:path";
import { PackageManager } from "../package/PackageManager.js";

export class ProjectInstaller {
  constructor(private readonly packageManager: PackageManager) {}

  async install(projectId: string, projectPath: string): Promise<boolean> {
    return true;
  }

  async uninstall(projectId: string, projectPath: string): Promise<boolean> {
    return true;
  }

  async update(projectId: string, projectPath: string): Promise<boolean> {
    return true;
  }
}
