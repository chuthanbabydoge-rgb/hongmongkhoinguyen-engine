import { PluginPermission } from "./Plugin.js";

export class PluginSandbox {
  constructor(private readonly permissions: PluginPermission[]) {}

  hasPermission(permission: PluginPermission): boolean {
    return this.permissions.includes(permission);
  }

  checkPermission(permission: PluginPermission): boolean {
    if (!this.hasPermission(permission)) {
      throw new Error(`Permission denied: ${permission}`);
    }
    return true;
  }

  execute<T>(permission: PluginPermission, fn: () => T): T {
    this.checkPermission(permission);
    return fn();
  }
}
