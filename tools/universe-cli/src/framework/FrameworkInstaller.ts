import fs from "node:fs";
import path from "node:path";
import { PackageManager } from "../package/PackageManager.js";

export class FrameworkInstaller {
  constructor(private readonly packageManager: PackageManager) {}

  async install(frameworkId: string, projectRoot: string): Promise<boolean> {
    const packageManager = PackageManager.getInstance();
    await packageManager.install(frameworkId);
    return true;
  }

  async uninstall(frameworkId: string, projectRoot: string): Promise<boolean> {
    const packageManager = PackageManager.getInstance();
    await packageManager.remove(frameworkId);
    return true;
  }

  async update(frameworkId: string, projectRoot: string): Promise<boolean> {
    const packageManager = PackageManager.getInstance();
    await packageManager.update(frameworkId);
    return true;
  }
}
