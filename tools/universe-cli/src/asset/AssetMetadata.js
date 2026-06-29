"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetMetadataManager = void 0;
var AssetMetadataManager = /** @class */ (function () {
    function AssetMetadataManager() {
        this.metadata = new Map();
    }
    AssetMetadataManager.prototype.add = function (metadata) {
        this.metadata.set(metadata.id, metadata);
    };
    AssetMetadataManager.prototype.remove = function (id) {
        this.metadata.delete(id);
    };
    AssetMetadataManager.prototype.get = function (id) {
        return this.metadata.get(id);
    };
    AssetMetadataManager.prototype.list = function () {
        return Array.from(this.metadata.values());
    };
    AssetMetadataManager.prototype.clear = function () {
        this.metadata.clear();
    };
    return AssetMetadataManager;
}());
exports.AssetMetadataManager = AssetMetadataManager;
