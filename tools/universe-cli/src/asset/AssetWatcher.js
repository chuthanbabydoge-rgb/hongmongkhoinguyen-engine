"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetWatcher = void 0;
var node_fs_1 = require("node:fs");
var AssetWatcher = /** @class */ (function () {
    function AssetWatcher() {
        this.watchers = new Map();
        this.callbacks = new Map();
    }
    AssetWatcher.prototype.watch = function (filePath, callback) {
        if (this.watchers.has(filePath)) {
            return;
        }
        var watcher = node_fs_1.default.watch(filePath, function (eventType) {
            if (eventType === "change") {
                callback();
            }
        });
        this.watchers.set(filePath, watcher);
        this.callbacks.set(filePath, callback);
    };
    AssetWatcher.prototype.unwatch = function (filePath) {
        var watcher = this.watchers.get(filePath);
        if (watcher) {
            watcher.close();
            this.watchers.delete(filePath);
            this.callbacks.delete(filePath);
        }
    };
    AssetWatcher.prototype.unwatchAll = function () {
        for (var _i = 0, _a = this.watchers; _i < _a.length; _i++) {
            var filePath = _a[_i][0];
            this.unwatch(filePath);
        }
    };
    return AssetWatcher;
}());
exports.AssetWatcher = AssetWatcher;
