"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetManifestParser = void 0;
var node_fs_1 = require("node:fs");
var AssetManifestParser = /** @class */ (function () {
    function AssetManifestParser() {
    }
    AssetManifestParser.parse = function (filePath) {
        try {
            var content = node_fs_1.default.readFileSync(filePath, "utf8");
            return JSON.parse(content);
        }
        catch (error) {
            console.error("Failed to parse asset manifest: ".concat(error.message));
            return null;
        }
    };
    AssetManifestParser.stringify = function (manifest) {
        return JSON.stringify(manifest, null, 2);
    };
    AssetManifestParser.toMetadata = function (manifest) {
        var _a, _b;
        return {
            id: manifest.id,
            name: manifest.name,
            type: manifest.type,
            version: manifest.version,
            author: manifest.author,
            description: manifest.description,
            tags: (_a = manifest.tags) !== null && _a !== void 0 ? _a : [],
            source: manifest.source,
            output: manifest.output,
            compression: manifest.compression,
            platform: manifest.platform,
            dependencies: (_b = manifest.dependencies) !== null && _b !== void 0 ? _b : [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
    };
    return AssetManifestParser;
}());
exports.AssetManifestParser = AssetManifestParser;
