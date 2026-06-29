"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureManifestManager = void 0;
var TextureManifestManager = /** @class */ (function () {
    function TextureManifestManager() {
        this.manifests = new Map();
    }
    TextureManifestManager.prototype.setManifest = function (id, manifest) {
        this.manifests.set(id, manifest);
    };
    TextureManifestManager.prototype.getManifest = function (id) {
        return this.manifests.get(id);
    };
    TextureManifestManager.prototype.listManifests = function () {
        return Array.from(this.manifests.values());
    };
    TextureManifestManager.prototype.clear = function () {
        this.manifests.clear();
    };
    return TextureManifestManager;
}());
exports.TextureManifestManager = TextureManifestManager;
