"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageBufferManager = void 0;
var StorageBufferManager = /** @class */ (function () {
    function StorageBufferManager() {
        this.buffers = new Map();
    }
    StorageBufferManager.prototype.createBuffer = function (id, name, binding, set, size, readonly) {
        if (readonly === void 0) { readonly = false; }
        var buffer = {
            id: id,
            name: name,
            binding: binding,
            set: set,
            size: size,
            data: new ArrayBuffer(size),
            readonly: readonly
        };
        this.buffers.set(id, buffer);
        return buffer;
    };
    StorageBufferManager.prototype.getBuffer = function (id) {
        return this.buffers.get(id);
    };
    StorageBufferManager.prototype.updateBuffer = function (id, data) {
        var buffer = this.buffers.get(id);
        if (buffer && !buffer.readonly) {
            buffer.data = data;
        }
    };
    StorageBufferManager.prototype.listBuffers = function () {
        return Array.from(this.buffers.values());
    };
    StorageBufferManager.prototype.clear = function () {
        this.buffers.clear();
    };
    return StorageBufferManager;
}());
exports.StorageBufferManager = StorageBufferManager;
