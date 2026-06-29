"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialManifestManager = void 0;
var MaterialManifestManager = /** @class */ (function () {
    function MaterialManifestManager() {
        this.manifests = new Map();
    }
    MaterialManifestManager.prototype.setManifest = function (id, manifest) {
        this.manifests.set(id, manifest);
    };
    MaterialManifestManager.prototype.getManifest = function (id) {
        return this.manifests.get(id);
    };
    MaterialManifestManager.prototype.listManifests = function () {
        return Array.from(this.manifests.values());
    };
    MaterialManifestManager.prototype.clear = function () {
        this.manifests.clear();
    };
    return MaterialManifestManager;
}());
exports.MaterialManifestManager = MaterialManifestManager;
