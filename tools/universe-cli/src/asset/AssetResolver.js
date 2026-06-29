"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetResolver = void 0;
var AssetResolver = /** @class */ (function () {
    function AssetResolver() {
        this.assets = new Map();
    }
    AssetResolver.prototype.register = function (asset) {
        this.assets.set(asset.id, asset);
    };
    AssetResolver.prototype.resolve = function (id) {
        return this.assets.get(id);
    };
    AssetResolver.prototype.resolveByPath = function (path) {
        for (var _i = 0, _a = this.assets.values(); _i < _a.length; _i++) {
            var asset = _a[_i];
            if (asset.source === path || asset.output === path) {
                return asset;
            }
        }
        return undefined;
    };
    AssetResolver.prototype.clear = function () {
        this.assets.clear();
    };
    return AssetResolver;
}());
exports.AssetResolver = AssetResolver;
