import { PackageManager } from "../package/PackageManager.js";

export class TemplateInstaller {
  constructor(private readonly packageManager: PackageManager) {}

  async install(templateId: string): Promise<boolean> {
    return true;
  }

  async uninstall(templateId: string): Promise<boolean> {
    return true;
  }

  async update(templateId: string): Promise<boolean> {
    return true;
  }
}
