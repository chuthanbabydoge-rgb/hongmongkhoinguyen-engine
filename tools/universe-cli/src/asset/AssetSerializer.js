"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetSerializer = void 0;
var AssetSerializer = /** @class */ (function () {
    function AssetSerializer() {
    }
    AssetSerializer.prototype.serialize = function (asset) {
        return JSON.stringify(asset, null, 2);
    };
    AssetSerializer.prototype.deserialize = function (data) {
        try {
            return JSON.parse(data);
        }
        catch (error) {
            console.error("Failed to deserialize asset: ".concat(error.message));
            return null;
        }
    };
    return AssetSerializer;
}());
exports.AssetSerializer = AssetSerializer;
