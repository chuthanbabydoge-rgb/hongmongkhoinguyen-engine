"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetRegistry = void 0;
var AssetRegistry = /** @class */ (function () {
    function AssetRegistry() {
        this.assets = new Map();
    }
    AssetRegistry.prototype.register = function (asset) {
        this.assets.set(asset.id, asset);
    };
    AssetRegistry.prototype.unregister = function (assetId) {
        this.assets.delete(assetId);
    };
    AssetRegistry.prototype.find = function (assetId) {
        return this.assets.get(assetId);
    };
    AssetRegistry.prototype.list = function () {
        return Array.from(this.assets.values());
    };
    AssetRegistry.prototype.exists = function (assetId) {
        return this.assets.has(assetId);
    };
    AssetRegistry.prototype.clear = function () {
        this.assets.clear();
    };
    return AssetRegistry;
}());
exports.AssetRegistry = AssetRegistry;
