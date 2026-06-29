"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectManifestParser = void 0;
var node_fs_1 = require("node:fs");
var ProjectManifestParser = /** @class */ (function () {
    function ProjectManifestParser() {
    }
    ProjectManifestParser.parse = function (filePath) {
        try {
            var content = node_fs_1.default.readFileSync(filePath, "utf8");
            return JSON.parse(content);
        }
        catch (error) {
            console.error("Failed to parse project manifest: ".concat(error.message));
            return null;
        }
    };
    ProjectManifestParser.stringify = function (manifest) {
        return JSON.stringify(manifest, null, 2);
    };
    ProjectManifestParser.toProject = function (manifest, projectPath) {
        var _a, _b, _c;
        return {
            id: manifest.name,
            name: manifest.name,
            displayName: manifest.displayName,
            version: manifest.version,
            type: "game",
            framework: manifest.framework,
            engine: manifest.engine,
            workspace: manifest.workspace,
            runtime: manifest.runtime,
            plugins: (_a = manifest.plugins) !== null && _a !== void 0 ? _a : [],
            packages: (_b = manifest.packages) !== null && _b !== void 0 ? _b : [],
            modules: (_c = manifest.modules) !== null && _c !== void 0 ? _c : [],
            assets: manifest.assets,
            build: manifest.build,
            state: "created",
            path: projectPath,
            createdAt: Date.now()
        };
    };
    return ProjectManifestParser;
}());
exports.ProjectManifestParser = ProjectManifestParser;
