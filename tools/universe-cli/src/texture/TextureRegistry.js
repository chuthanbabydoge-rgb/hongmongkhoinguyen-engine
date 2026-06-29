"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureRegistry = void 0;
var TextureRegistry = /** @class */ (function () {
    function TextureRegistry() {
        this.textures = new Map();
    }
    TextureRegistry.prototype.register = function (texture) {
        this.textures.set(texture.id, texture);
    };
    TextureRegistry.prototype.unregister = function (textureId) {
        return this.textures.delete(textureId);
    };
    TextureRegistry.prototype.find = function (textureId) {
        return this.textures.get(textureId);
    };
    TextureRegistry.prototype.list = function () {
        return Array.from(this.textures.values());
    };
    TextureRegistry.prototype.exists = function (textureId) {
        return this.textures.has(textureId);
    };
    TextureRegistry.prototype.clear = function () {
        this.textures.clear();
    };
    return TextureRegistry;
}());
exports.TextureRegistry = TextureRegistry;
