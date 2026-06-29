"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkspaceLoader = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var Workspace_js_1 = require("./Workspace.js");
var WorkspaceLoader = /** @class */ (function () {
    function WorkspaceLoader(roots) {
        this.roots = roots;
    }
    WorkspaceLoader.prototype.load = function (workspaceRoot) {
        var root = node_path_1.default.resolve(workspaceRoot);
        var manifestPath = node_path_1.default.join(root, "hongmeng.workspace.json");
        if (!node_fs_1.default.existsSync(manifestPath)) {
            throw new Error("Workspace manifest not found at ".concat(manifestPath));
        }
        var manifestText = node_fs_1.default.readFileSync(manifestPath, "utf8");
        var manifest = JSON.parse(manifestText);
        return new Workspace_js_1.Workspace(root, manifest);
    };
    WorkspaceLoader.prototype.loadAll = function () {
        var _this = this;
        return this.roots
            .filter(function (root) { return node_fs_1.default.existsSync(node_path_1.default.join(root, "hongmeng.workspace.json")); })
            .map(function (root) { return _this.load(root); });
    };
    return WorkspaceLoader;
}());
exports.WorkspaceLoader = WorkspaceLoader;
