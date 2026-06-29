import { PluginPermission } from "./Plugin.js";

export interface PermissionCheck {
  permission: PluginPermission;
  granted: boolean;
  reason?: string;
}

export class PluginPermissionManager {
  private grantedPermissions = new Map<string, PluginPermission[]>();

  grant(pluginName: string, permissions: PluginPermission[]): void {
    this.grantedPermissions.set(pluginName, permissions);
  }

  revoke(pluginName: string): void {
    this.grantedPermissions.delete(pluginName);
  }

  check(pluginName: string, permission: PluginPermission): PermissionCheck {
    const granted = this.grantedPermissions.get(pluginName) ?? [];
    const hasPermission = granted.includes(permission);

    return {
      permission,
      granted: hasPermission,
      reason: hasPermission ? undefined : `Permission '${permission}' not granted to plugin '${pluginName}'`
    };
  }

  checkAll(pluginName: string, permissions: PluginPermission[]): PermissionCheck[] {
    return permissions.map((permission) => this.check(pluginName, permission));
  }

  getGrantedPermissions(pluginName: string): PluginPermission[] {
    return this.grantedPermissions.get(pluginName) ?? [];
  }
}
