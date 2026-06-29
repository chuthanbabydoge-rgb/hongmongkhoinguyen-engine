"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneManifestParser = void 0;
var node_fs_1 = require("node:fs");
var SceneManifestParser = /** @class */ (function () {
    function SceneManifestParser() {
    }
    SceneManifestParser.parse = function (filePath) {
        try {
            var content = node_fs_1.default.readFileSync(filePath, "utf8");
            return JSON.parse(content);
        }
        catch (error) {
            console.error("Failed to parse scene manifest: ".concat(error.message));
            return null;
        }
    };
    SceneManifestParser.stringify = function (manifest) {
        return JSON.stringify(manifest, null, 2);
    };
    SceneManifestParser.toMetadata = function (manifest) {
        return {
            id: manifest.id,
            name: manifest.name,
            version: manifest.version,
            author: manifest.author,
            description: manifest.description,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
    };
    return SceneManifestParser;
}());
exports.SceneManifestParser = SceneManifestParser;
