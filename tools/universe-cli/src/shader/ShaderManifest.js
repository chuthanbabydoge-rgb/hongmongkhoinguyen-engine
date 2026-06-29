"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderManifestManager = void 0;
var ShaderManifestManager = /** @class */ (function () {
    function ShaderManifestManager() {
        this.manifests = new Map();
    }
    ShaderManifestManager.prototype.setManifest = function (id, manifest) {
        this.manifests.set(id, manifest);
    };
    ShaderManifestManager.prototype.getManifest = function (id) {
        return this.manifests.get(id);
    };
    ShaderManifestManager.prototype.listManifests = function () {
        return Array.from(this.manifests.values());
    };
    ShaderManifestManager.prototype.clear = function () {
        this.manifests.clear();
    };
    return ShaderManifestManager;
}());
exports.ShaderManifestManager = ShaderManifestManager;
