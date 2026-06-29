"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseModule = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var BaseModule = /** @class */ (function () {
    function BaseModule() {
    }
    BaseModule.prototype.install = function (projectRoot) {
        var moduleDir = node_path_1.default.join(projectRoot, "modules", this.id);
        if (node_fs_1.default.existsSync(moduleDir)) {
            throw new Error("Module already installed: ".concat(this.id));
        }
        node_fs_1.default.mkdirSync(moduleDir, { recursive: true });
        node_fs_1.default.writeFileSync(node_path_1.default.join(moduleDir, "MODULE.md"), "# ".concat(this.name, "\n\n").concat(this.description, "\n"), "utf8");
    };
    BaseModule.prototype.uninstall = function (projectRoot) {
        var moduleDir = node_path_1.default.join(projectRoot, "modules", this.id);
        if (!node_fs_1.default.existsSync(moduleDir)) {
            throw new Error("Module not installed: ".concat(this.id));
        }
        node_fs_1.default.rmSync(moduleDir, { recursive: true, force: true });
    };
    BaseModule.prototype.validate = function (projectRoot) {
        var moduleDir = node_path_1.default.join(projectRoot, "modules", this.id);
        return node_fs_1.default.existsSync(moduleDir);
    };
    BaseModule.prototype.postInstall = function (projectRoot) {
        var _a;
        var manifestPath = this.getManifestPath(projectRoot);
        if (!node_fs_1.default.existsSync(manifestPath)) {
            return;
        }
        var current = JSON.parse(node_fs_1.default.readFileSync(manifestPath, "utf8"));
        current.modules = (_a = current.modules) !== null && _a !== void 0 ? _a : [];
        if (!current.modules.includes(this.id)) {
            current.modules.push(this.id);
            node_fs_1.default.writeFileSync(manifestPath, JSON.stringify(current, null, 2), "utf8");
        }
    };
    BaseModule.prototype.getManifestPath = function (projectRoot) {
        var workspaceManifest = node_path_1.default.join(projectRoot, "hongmeng.workspace.json");
        var projectManifest = node_path_1.default.join(projectRoot, "hongmeng.json");
        if (node_fs_1.default.existsSync(workspaceManifest)) {
            return workspaceManifest;
        }
        return projectManifest;
    };
    return BaseModule;
}());
exports.BaseModule = BaseModule;
