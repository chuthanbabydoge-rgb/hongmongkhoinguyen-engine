"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginManifestParser = void 0;
var PluginManifestParser = /** @class */ (function () {
    function PluginManifestParser() {
    }
    PluginManifestParser.parse = function (content) {
        return JSON.parse(content);
    };
    PluginManifestParser.stringify = function (manifest) {
        return JSON.stringify(manifest, null, 2);
    };
    PluginManifestParser.toPlugin = function (manifest, path) {
        return {
            name: manifest.name,
            version: manifest.version,
            displayName: manifest.displayName,
            description: manifest.description,
            author: manifest.author,
            engine: manifest.engine,
            permissions: manifest.permissions,
            main: manifest.main,
            path: path,
            state: "unloaded",
            enabled: true
        };
    };
    return PluginManifestParser;
}());
exports.PluginManifestParser = PluginManifestParser;
