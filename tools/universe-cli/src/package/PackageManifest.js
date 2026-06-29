"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackageManifestParser = void 0;
var PackageManifestParser = /** @class */ (function () {
    function PackageManifestParser() {
    }
    PackageManifestParser.parse = function (content) {
        return JSON.parse(content);
    };
    PackageManifestParser.stringify = function (manifest) {
        return JSON.stringify(manifest, null, 2);
    };
    PackageManifestParser.toPackage = function (manifest, path) {
        return {
            name: manifest.name,
            version: manifest.version,
            type: manifest.type,
            description: manifest.description,
            author: manifest.author,
            license: manifest.license,
            dependencies: manifest.dependencies,
            path: path,
            installed: false
        };
    };
    return PackageManifestParser;
}());
exports.PackageManifestParser = PackageManifestParser;
