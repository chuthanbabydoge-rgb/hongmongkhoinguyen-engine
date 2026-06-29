"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldManifestParser = void 0;
var node_fs_1 = require("node:fs");
var WorldManifestParser = /** @class */ (function () {
    function WorldManifestParser() {
    }
    WorldManifestParser.parse = function (filePath) {
        try {
            var content = node_fs_1.default.readFileSync(filePath, "utf8");
            return JSON.parse(content);
        }
        catch (error) {
            console.error("Failed to parse world manifest: ".concat(error.message));
            return null;
        }
    };
    WorldManifestParser.stringify = function (manifest) {
        return JSON.stringify(manifest, null, 2);
    };
    WorldManifestParser.toMetadata = function (manifest) {
        return {
            id: manifest.id,
            name: manifest.name,
            displayName: manifest.displayName,
            version: manifest.version,
            author: manifest.author,
            description: manifest.description,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
    };
    return WorldManifestParser;
}());
exports.WorldManifestParser = WorldManifestParser;
