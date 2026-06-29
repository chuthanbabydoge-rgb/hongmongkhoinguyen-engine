"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginValidator = void 0;
var PluginValidator = /** @class */ (function () {
    function PluginValidator() {
    }
    PluginValidator.prototype.validateManifest = function (manifest) {
        var _a;
        var errors = [];
        var warnings = [];
        if (!manifest.name) {
            errors.push("Plugin name is required");
        }
        else if (!this.isValidPluginName(manifest.name)) {
            errors.push("Invalid plugin name: ".concat(manifest.name));
        }
        if (!manifest.version) {
            errors.push("Plugin version is required");
        }
        else if (!this.isValidVersion(manifest.version)) {
            errors.push("Invalid version format: ".concat(manifest.version));
        }
        if (!manifest.engine) {
            errors.push("Engine version requirement is required");
        }
        if (!manifest.main) {
            errors.push("Main entry point is required");
        }
        if (!manifest.permissions || manifest.permissions.length === 0) {
            warnings.push("No permissions requested - plugin may not function properly");
        }
        for (var _i = 0, _b = (_a = manifest.permissions) !== null && _a !== void 0 ? _a : []; _i < _b.length; _i++) {
            var permission = _b[_i];
            if (!this.isValidPermission(permission)) {
                errors.push("Invalid permission: ".concat(permission));
            }
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    PluginValidator.prototype.isValidPluginName = function (name) {
        return /^@[a-z0-9-]+\/[a-z0-9-]+$|^[a-z0-9-]+$/.test(name);
    };
    PluginValidator.prototype.isValidVersion = function (version) {
        return /^\d+\.\d+\.\d+(-.+)?$/.test(version);
    };
    PluginValidator.prototype.isValidPermission = function (permission) {
        var validPermissions = [
            "filesystem",
            "network",
            "workspace",
            "runtime",
            "event",
            "configuration",
            "package",
            "storage"
        ];
        return validPermissions.includes(permission);
    };
    return PluginValidator;
}());
exports.PluginValidator = PluginValidator;
