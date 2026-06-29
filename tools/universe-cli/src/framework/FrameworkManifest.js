"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkManifestParser = void 0;
var node_fs_1 = require("node:fs");
var FrameworkManifestParser = /** @class */ (function () {
    function FrameworkManifestParser() {
    }
    FrameworkManifestParser.parse = function (filePath) {
        try {
            var content = node_fs_1.default.readFileSync(filePath, "utf8");
            return JSON.parse(content);
        }
        catch (error) {
            console.error("Failed to parse framework manifest: ".concat(error.message));
            return null;
        }
    };
    FrameworkManifestParser.stringify = function (manifest) {
        return JSON.stringify(manifest, null, 2);
    };
    FrameworkManifestParser.toFramework = function (manifest, manifestPath) {
        var _a, _b;
        return {
            id: manifest.name,
            name: manifest.name,
            displayName: manifest.displayName,
            version: manifest.version,
            type: manifest.type,
            author: manifest.author,
            description: "",
            engine: manifest.engine,
            entry: manifest.entry,
            dependencies: (_a = manifest.dependencies) !== null && _a !== void 0 ? _a : {},
            permissions: ((_b = manifest.permissions) !== null && _b !== void 0 ? _b : []),
            state: "created",
            enabled: true
        };
    };
    return FrameworkManifestParser;
}());
exports.FrameworkManifestParser = FrameworkManifestParser;
