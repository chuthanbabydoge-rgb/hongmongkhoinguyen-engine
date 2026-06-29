"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UniformBufferManager = void 0;
var UniformBufferManager = /** @class */ (function () {
    function UniformBufferManager() {
        this.buffers = new Map();
    }
    UniformBufferManager.prototype.createBuffer = function (id, name, binding, set, size) {
        var buffer = {
            id: id,
            name: name,
            binding: binding,
            set: set,
            size: size,
            data: new ArrayBuffer(size)
        };
        this.buffers.set(id, buffer);
        return buffer;
    };
    UniformBufferManager.prototype.getBuffer = function (id) {
        return this.buffers.get(id);
    };
    UniformBufferManager.prototype.updateBuffer = function (id, data) {
        var buffer = this.buffers.get(id);
        if (buffer) {
            buffer.data = data;
        }
    };
    UniformBufferManager.prototype.listBuffers = function () {
        return Array.from(this.buffers.values());
    };
    UniformBufferManager.prototype.clear = function () {
        this.buffers.clear();
    };
    return UniformBufferManager;
}());
exports.UniformBufferManager = UniformBufferManager;
