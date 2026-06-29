"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkInstaller = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var ModuleInstaller_js_1 = require("../modules/ModuleInstaller.js");
var FrameworkInstaller = /** @class */ (function () {
    function FrameworkInstaller(frameworkRegistry, moduleRegistry) {
        this.frameworkRegistry = frameworkRegistry;
        this.moduleRegistry = moduleRegistry;
    }
    FrameworkInstaller.prototype.install = function (frameworkId, projectRoot) {
        var framework = this.frameworkRegistry.find(frameworkId);
        if (!framework) {
            throw new Error("Framework not found: ".concat(frameworkId));
        }
        var manifest = this.projectManifest(projectRoot);
        var installedFramework = manifest.framework;
        if (installedFramework && installedFramework !== frameworkId) {
            throw new Error("A framework is already installed: ".concat(installedFramework));
        }
        if (installedFramework === frameworkId) {
            throw new Error("Framework already installed: ".concat(frameworkId));
        }
        var moduleInstaller = new ModuleInstaller_js_1.ModuleInstaller(this.moduleRegistry);
        for (var _i = 0, _a = framework.modules; _i < _a.length; _i++) {
            var moduleId = _a[_i];
            if (!moduleInstaller.isInstalled(moduleId, projectRoot)) {
                moduleInstaller.install(moduleId, projectRoot);
            }
        }
        framework.install(projectRoot);
        framework.postInstall(projectRoot);
    };
    FrameworkInstaller.prototype.uninstall = function (frameworkId, projectRoot) {
        var _a;
        var manifest = this.projectManifest(projectRoot);
        if (manifest.framework !== frameworkId) {
            throw new Error("Framework not installed: ".concat(frameworkId));
        }
        var framework = this.frameworkRegistry.find(frameworkId);
        if (!framework) {
            throw new Error("Framework not found: ".concat(frameworkId));
        }
        var installedModules = new Set(((_a = manifest.modules) !== null && _a !== void 0 ? _a : []));
        var remainingModules = Array.from(installedModules).filter(function (moduleId) { return !framework.modules.includes(moduleId); });
        manifest.modules = remainingModules;
        manifest.framework = undefined;
        node_fs_1.default.writeFileSync(node_path_1.default.join(projectRoot, "hongmeng.json"), JSON.stringify(manifest, null, 2), "utf8");
        var frameworkDir = node_path_1.default.join(projectRoot, "frameworks", framework.id);
        if (node_fs_1.default.existsSync(frameworkDir)) {
            node_fs_1.default.rmSync(frameworkDir, { recursive: true, force: true });
        }
    };
    FrameworkInstaller.prototype.info = function (frameworkId) {
        return this.frameworkRegistry.find(frameworkId);
    };
    FrameworkInstaller.prototype.list = function () {
        return this.frameworkRegistry.list();
    };
    FrameworkInstaller.prototype.projectManifest = function (projectRoot) {
        var manifestPath = node_path_1.default.join(projectRoot, "hongmeng.json");
        if (!node_fs_1.default.existsSync(manifestPath)) {
            return { modules: [] };
        }
        return JSON.parse(node_fs_1.default.readFileSync(manifestPath, "utf8"));
    };
    return FrameworkInstaller;
}());
exports.FrameworkInstaller = FrameworkInstaller;
