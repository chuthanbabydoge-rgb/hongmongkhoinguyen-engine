"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkspaceGenerator = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var Workspace_js_1 = require("./Workspace.js");
var DEFAULT_DIRECTORIES = [
    "apps",
    "services",
    "packages",
    "plugins",
    "assets",
    "configs",
    "scripts",
    "docs",
    "tools"
];
var WorkspaceGenerator = /** @class */ (function () {
    function WorkspaceGenerator() {
    }
    WorkspaceGenerator.prototype.generate = function (workspaceRoot, name, frameworkId) {
        if (node_fs_1.default.existsSync(workspaceRoot) && node_fs_1.default.existsSync(node_path_1.default.join(workspaceRoot, "hongmeng.workspace.json"))) {
            throw new Error("Workspace already exists at ".concat(workspaceRoot));
        }
        node_fs_1.default.mkdirSync(workspaceRoot, { recursive: true });
        DEFAULT_DIRECTORIES.forEach(function (directory) { return node_fs_1.default.mkdirSync(node_path_1.default.join(workspaceRoot, directory), { recursive: true }); });
        var manifest = {
            name: name,
            engine: "HongMongKhoiNguyen Engine",
            version: "1.0.0",
            framework: frameworkId,
            modules: [],
            apps: [],
            services: [],
            packages: [],
            plugins: [],
            assets: [],
            configs: [],
            docs: [],
            scripts: [],
            tools: []
        };
        var workspace = new Workspace_js_1.Workspace(workspaceRoot, manifest);
        workspace.save();
        return workspace;
    };
    return WorkspaceGenerator;
}());
exports.WorkspaceGenerator = WorkspaceGenerator;
