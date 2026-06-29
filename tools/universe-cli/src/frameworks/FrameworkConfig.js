"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkConfigManager = void 0;
var FrameworkConfigManager = /** @class */ (function () {
    function FrameworkConfigManager() {
        this.configs = new Map();
    }
    FrameworkConfigManager.prototype.setConfig = function (config) {
        this.configs.set(config.id, config);
    };
    FrameworkConfigManager.prototype.getConfig = function (frameworkId) {
        return this.configs.get(frameworkId);
    };
    FrameworkConfigManager.prototype.removeConfig = function (frameworkId) {
        this.configs.delete(frameworkId);
    };
    FrameworkConfigManager.prototype.enableFramework = function (frameworkId) {
        var config = this.configs.get(frameworkId);
        if (config) {
            config.enabled = true;
        }
        else {
            this.configs.set(frameworkId, {
                id: frameworkId,
                enabled: true,
                settings: {},
                moduleOverrides: {},
                customPaths: {}
            });
        }
    };
    FrameworkConfigManager.prototype.disableFramework = function (frameworkId) {
        var config = this.configs.get(frameworkId);
        if (config) {
            config.enabled = false;
        }
    };
    FrameworkConfigManager.prototype.isFrameworkEnabled = function (frameworkId) {
        var _a;
        var config = this.configs.get(frameworkId);
        return (_a = config === null || config === void 0 ? void 0 : config.enabled) !== null && _a !== void 0 ? _a : true;
    };
    FrameworkConfigManager.prototype.setModuleOverride = function (frameworkId, moduleId, enabled) {
        var config = this.configs.get(frameworkId);
        if (!config) {
            config = {
                id: frameworkId,
                enabled: true,
                settings: {},
                moduleOverrides: {},
                customPaths: {}
            };
            this.configs.set(frameworkId, config);
        }
        config.moduleOverrides[moduleId] = enabled;
    };
    FrameworkConfigManager.prototype.isModuleEnabled = function (frameworkId, moduleId) {
        var config = this.configs.get(frameworkId);
        if (!config || !config.moduleOverrides[moduleId]) {
            return true;
        }
        return config.moduleOverrides[moduleId];
    };
    FrameworkConfigManager.prototype.setSetting = function (frameworkId, key, value) {
        var config = this.configs.get(frameworkId);
        if (!config) {
            config = {
                id: frameworkId,
                enabled: true,
                settings: {},
                moduleOverrides: {},
                customPaths: {}
            };
            this.configs.set(frameworkId, config);
        }
        config.settings[key] = value;
    };
    FrameworkConfigManager.prototype.getSetting = function (frameworkId, key) {
        var config = this.configs.get(frameworkId);
        return config === null || config === void 0 ? void 0 : config.settings[key];
    };
    FrameworkConfigManager.prototype.setCustomPath = function (frameworkId, pathKey, pathValue) {
        var config = this.configs.get(frameworkId);
        if (!config) {
            config = {
                id: frameworkId,
                enabled: true,
                settings: {},
                moduleOverrides: {},
                customPaths: {}
            };
            this.configs.set(frameworkId, config);
        }
        config.customPaths[pathKey] = pathValue;
    };
    FrameworkConfigManager.prototype.getCustomPath = function (frameworkId, pathKey) {
        var config = this.configs.get(frameworkId);
        return config === null || config === void 0 ? void 0 : config.customPaths[pathKey];
    };
    FrameworkConfigManager.prototype.listConfigs = function () {
        return Array.from(this.configs.values());
    };
    FrameworkConfigManager.prototype.clear = function () {
        this.configs.clear();
    };
    return FrameworkConfigManager;
}());
exports.FrameworkConfigManager = FrameworkConfigManager;
