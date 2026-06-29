"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginPermissionManager = void 0;
var PluginPermissionManager = /** @class */ (function () {
    function PluginPermissionManager() {
        this.grantedPermissions = new Map();
    }
    PluginPermissionManager.prototype.grant = function (pluginName, permissions) {
        this.grantedPermissions.set(pluginName, permissions);
    };
    PluginPermissionManager.prototype.revoke = function (pluginName) {
        this.grantedPermissions.delete(pluginName);
    };
    PluginPermissionManager.prototype.check = function (pluginName, permission) {
        var _a;
        var granted = (_a = this.grantedPermissions.get(pluginName)) !== null && _a !== void 0 ? _a : [];
        var hasPermission = granted.includes(permission);
        return {
            permission: permission,
            granted: hasPermission,
            reason: hasPermission ? undefined : "Permission '".concat(permission, "' not granted to plugin '").concat(pluginName, "'")
        };
    };
    PluginPermissionManager.prototype.checkAll = function (pluginName, permissions) {
        var _this = this;
        return permissions.map(function (permission) { return _this.check(pluginName, permission); });
    };
    PluginPermissionManager.prototype.getGrantedPermissions = function (pluginName) {
        var _a;
        return (_a = this.grantedPermissions.get(pluginName)) !== null && _a !== void 0 ? _a : [];
    };
    return PluginPermissionManager;
}());
exports.PluginPermissionManager = PluginPermissionManager;
