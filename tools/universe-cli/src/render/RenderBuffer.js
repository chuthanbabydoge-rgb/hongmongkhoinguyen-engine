"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderBufferManager = void 0;
var RenderBufferManager = /** @class */ (function () {
    function RenderBufferManager() {
        this.buffers = new Map();
    }
    RenderBufferManager.prototype.createBuffer = function (id, size, stride) {
        if (stride === void 0) { stride = 0; }
        var buffer = {
            id: id,
            size: size,
            usage: [],
            stride: stride
        };
        this.buffers.set(id, buffer);
        return buffer;
    };
    RenderBufferManager.prototype.getBuffer = function (id) {
        return this.buffers.get(id);
    };
    RenderBufferManager.prototype.removeBuffer = function (id) {
        return this.buffers.delete(id);
    };
    RenderBufferManager.prototype.listBuffers = function () {
        return Array.from(this.buffers.values());
    };
    return RenderBufferManager;
}());
exports.RenderBufferManager = RenderBufferManager;
