"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectTemplate = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var ProjectTemplate = /** @class */ (function () {
    function ProjectTemplate() {
    }
    ProjectTemplate.generate = function (name, framework, outputPath) {
        var projectDir = node_path_1.default.join(outputPath, name);
        if (!node_fs_1.default.existsSync(projectDir)) {
            node_fs_1.default.mkdirSync(projectDir, { recursive: true });
        }
        var manifest = {
            name: name,
            displayName: name,
            version: "1.0.0",
            framework: framework,
            engine: ">=1.0.0",
            workspace: "default",
            runtime: "runtime",
            plugins: [],
            packages: [],
            modules: [],
            assets: "assets",
            build: "build"
        };
        node_fs_1.default.writeFileSync(node_path_1.default.join(projectDir, "hmk-project.json"), JSON.stringify(manifest, null, 2));
        var directories = [
            "assets/audio",
            "assets/video",
            "assets/textures",
            "assets/materials",
            "assets/meshes",
            "assets/animations",
            "assets/worlds",
            "assets/scenes",
            "assets/levels",
            "scripts",
            "configs",
            "runtime",
            "plugins",
            "packages",
            "modules",
            "tests",
            "docs",
            "build",
            "dist",
            "temp",
            "logs"
        ];
        for (var _i = 0, directories_1 = directories; _i < directories_1.length; _i++) {
            var dir = directories_1[_i];
            var dirPath = node_path_1.default.join(projectDir, dir);
            if (!node_fs_1.default.existsSync(dirPath)) {
                node_fs_1.default.mkdirSync(dirPath, { recursive: true });
            }
        }
        var indexTs = "export default class ".concat(name, "Project {\n  async initialize(context: unknown): Promise<void> {\n    console.log('").concat(name, " Project initialized');\n  }\n\n  async open(context: unknown): Promise<void> {\n    console.log('").concat(name, " Project opened');\n  }\n\n  async close(context: unknown): Promise<void> {\n    console.log('").concat(name, " Project closed');\n  }\n\n  async build(context: unknown): Promise<void> {\n    console.log('").concat(name, " Project built');\n  }\n\n  async dispose(): Promise<void> {\n    console.log('").concat(name, " Project disposed');\n  }\n}\n");
        node_fs_1.default.writeFileSync(node_path_1.default.join(projectDir, "runtime", "index.ts"), indexTs);
    };
    return ProjectTemplate;
}());
exports.ProjectTemplate = ProjectTemplate;
