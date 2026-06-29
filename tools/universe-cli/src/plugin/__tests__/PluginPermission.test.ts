import { PluginPermissionManager } from "../PluginPermission.js";
import { PluginPermission } from "../Plugin.js";

describe("PluginPermissionManager", () => {
  test("should grant permissions", () => {
    const manager = new PluginPermissionManager();
    const permissions: PluginPermission[] = ["filesystem", "event"];
    manager.grant("test-plugin", permissions);
    const granted = manager.getGrantedPermissions("test-plugin");
    expect(granted).toEqual(permissions);
  });

  test("should check permission", () => {
    const manager = new PluginPermissionManager();
    manager.grant("test-plugin", ["filesystem"]);
    const check = manager.check("test-plugin", "filesystem");
    expect(check.granted).toBe(true);
  });

  test("should deny missing permission", () => {
    const manager = new PluginPermissionManager();
    manager.grant("test-plugin", ["filesystem"]);
    const check = manager.check("test-plugin", "network");
    expect(check.granted).toBe(false);
  });

  test("should revoke permissions", () => {
    const manager = new PluginPermissionManager();
    manager.grant("test-plugin", ["filesystem"]);
    manager.revoke("test-plugin");
    const granted = manager.getGrantedPermissions("test-plugin");
    expect(granted).toHaveLength(0);
  });
});
