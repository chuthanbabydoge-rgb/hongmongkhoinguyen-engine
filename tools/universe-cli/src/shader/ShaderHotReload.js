"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderHotReload = void 0;
var ShaderHotReload = /** @class */ (function () {
    function ShaderHotReload() {
        this.watchers = new Map();
        this.callbacks = new Map();
        this.enabled = true;
    }
    ShaderHotReload.prototype.enable = function () {
        this.enabled = true;
    };
    ShaderHotReload.prototype.disable = function () {
        this.enabled = false;
    };
    ShaderHotReload.prototype.isEnabled = function () {
        return this.enabled;
    };
    ShaderHotReload.prototype.watch = function (shaderId, filePath, callback) {
        var _this = this;
        if (!this.callbacks.has(shaderId)) {
            this.callbacks.set(shaderId, []);
        }
        this.callbacks.get(shaderId).push(callback);
        var watcher = new FileSystemWatcher(filePath, function () {
            if (_this.enabled) {
                _this.triggerReload(shaderId);
            }
        });
        this.watchers.set(shaderId, watcher);
    };
    ShaderHotReload.prototype.unwatch = function (shaderId) {
        var watcher = this.watchers.get(shaderId);
        if (watcher) {
            watcher.dispose();
            this.watchers.delete(shaderId);
        }
        this.callbacks.delete(shaderId);
    };
    ShaderHotReload.prototype.triggerReload = function (shaderId) {
        var callbacks = this.callbacks.get(shaderId);
        if (callbacks) {
            for (var _i = 0, callbacks_1 = callbacks; _i < callbacks_1.length; _i++) {
                var callback = callbacks_1[_i];
                callback({ id: shaderId });
            }
        }
    };
    ShaderHotReload.prototype.clear = function () {
        for (var _i = 0, _a = this.watchers.values(); _i < _a.length; _i++) {
            var watcher = _a[_i];
            watcher.dispose();
        }
        this.watchers.clear();
        this.callbacks.clear();
    };
    return ShaderHotReload;
}());
exports.ShaderHotReload = ShaderHotReload;
var FileSystemWatcher = /** @class */ (function () {
    function FileSystemWatcher(filePath, onChange) {
        this.filePath = filePath;
        this.onChange = onChange;
        this.startWatching();
    }
    FileSystemWatcher.prototype.startWatching = function () {
        var _this = this;
        this.interval = setInterval(function () {
            _this.checkForChanges();
        }, 1000);
    };
    FileSystemWatcher.prototype.checkForChanges = function () {
        // Placeholder for file change detection
        // In a real implementation, this would use fs.watch or similar
    };
    FileSystemWatcher.prototype.dispose = function () {
        if (this.interval) {
            clearInterval(this.interval);
        }
    };
    return FileSystemWatcher;
}());
