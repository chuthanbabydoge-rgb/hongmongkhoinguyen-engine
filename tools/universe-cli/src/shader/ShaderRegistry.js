"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderRegistry = void 0;
var ShaderRegistry = /** @class */ (function () {
    function ShaderRegistry() {
        this.shaders = new Map();
    }
    ShaderRegistry.prototype.register = function (shader) {
        this.shaders.set(shader.id, shader);
    };
    ShaderRegistry.prototype.unregister = function (shaderId) {
        return this.shaders.delete(shaderId);
    };
    ShaderRegistry.prototype.find = function (shaderId) {
        return this.shaders.get(shaderId);
    };
    ShaderRegistry.prototype.list = function () {
        return Array.from(this.shaders.values());
    };
    ShaderRegistry.prototype.exists = function (shaderId) {
        return this.shaders.has(shaderId);
    };
    ShaderRegistry.prototype.clear = function () {
        this.shaders.clear();
    };
    return ShaderRegistry;
}());
exports.ShaderRegistry = ShaderRegistry;
