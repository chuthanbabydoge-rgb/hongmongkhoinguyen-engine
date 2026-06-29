"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetStorage = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var AssetStorage = /** @class */ (function () {
    function AssetStorage(storagePath) {
        this.storagePath = storagePath;
    }
    AssetStorage.prototype.store = function (assetId, data) {
        var filePath = node_path_1.default.join(this.storagePath, assetId);
        node_fs_1.default.mkdirSync(node_path_1.default.dirname(filePath), { recursive: true });
        node_fs_1.default.writeFileSync(filePath, data);
    };
    AssetStorage.prototype.retrieve = function (assetId) {
        var filePath = node_path_1.default.join(this.storagePath, assetId);
        if (node_fs_1.default.existsSync(filePath)) {
            return node_fs_1.default.readFileSync(filePath);
        }
        return null;
    };
    AssetStorage.prototype.exists = function (assetId) {
        var filePath = node_path_1.default.join(this.storagePath, assetId);
        return node_fs_1.default.existsSync(filePath);
    };
    AssetStorage.prototype.delete = function (assetId) {
        var filePath = node_path_1.default.join(this.storagePath, assetId);
        if (node_fs_1.default.existsSync(filePath)) {
            node_fs_1.default.unlinkSync(filePath);
        }
    };
    return AssetStorage;
}());
exports.AssetStorage = AssetStorage;
