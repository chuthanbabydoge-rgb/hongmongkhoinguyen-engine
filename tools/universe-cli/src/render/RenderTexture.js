"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderTextureManager = void 0;
var RenderTextureManager = /** @class */ (function () {
    function RenderTextureManager() {
        this.textures = new Map();
    }
    RenderTextureManager.prototype.createTexture = function (id, width, height, format, samples) {
        if (samples === void 0) { samples = 1; }
        var texture = {
            id: id,
            width: width,
            height: height,
            format: format,
            usage: [],
            samples: samples
        };
        this.textures.set(id, texture);
        return texture;
    };
    RenderTextureManager.prototype.getTexture = function (id) {
        return this.textures.get(id);
    };
    RenderTextureManager.prototype.removeTexture = function (id) {
        return this.textures.delete(id);
    };
    RenderTextureManager.prototype.listTextures = function () {
        return Array.from(this.textures.values());
    };
    return RenderTextureManager;
}());
exports.RenderTextureManager = RenderTextureManager;
