"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityManifestParser = void 0;
var node_fs_1 = require("node:fs");
var EntityManifestParser = /** @class */ (function () {
    function EntityManifestParser() {
    }
    EntityManifestParser.parse = function (filePath) {
        try {
            var content = node_fs_1.default.readFileSync(filePath, "utf8");
            return JSON.parse(content);
        }
        catch (error) {
            console.error("Failed to parse entity manifest: ".concat(error.message));
            return null;
        }
    };
    EntityManifestParser.stringify = function (manifest) {
        return JSON.stringify(manifest, null, 2);
    };
    EntityManifestParser.toMetadata = function (manifest) {
        return {
            id: manifest.id,
            uuid: manifest.uuid,
            name: manifest.name,
            displayName: manifest.displayName,
            type: manifest.type,
            enabled: manifest.enabled,
            active: manifest.active,
            layer: manifest.layer,
            tags: manifest.tags,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
    };
    return EntityManifestParser;
}());
exports.EntityManifestParser = EntityManifestParser;
