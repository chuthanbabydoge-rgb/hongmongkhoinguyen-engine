"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderLibrary = void 0;
var ShaderLibrary = /** @class */ (function () {
    function ShaderLibrary() {
        this.shaders = new Map();
        this.categories = new Map();
    }
    ShaderLibrary.prototype.register = function (shader, category) {
        var _a;
        if (category === void 0) { category = "default"; }
        this.shaders.set(shader.id, shader);
        var categoryShaders = (_a = this.categories.get(category)) !== null && _a !== void 0 ? _a : [];
        categoryShaders.push(shader.id);
        this.categories.set(category, categoryShaders);
    };
    ShaderLibrary.prototype.unregister = function (shaderId) {
        this.shaders.delete(shaderId);
        for (var _i = 0, _a = this.categories.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], category = _b[0], shaders = _b[1];
            var index = shaders.indexOf(shaderId);
            if (index !== -1) {
                shaders.splice(index, 1);
            }
        }
    };
    ShaderLibrary.prototype.find = function (shaderId) {
        return this.shaders.get(shaderId);
    };
    ShaderLibrary.prototype.findByCategory = function (category) {
        var _a;
        var shaderIds = (_a = this.categories.get(category)) !== null && _a !== void 0 ? _a : [];
        var shaders = [];
        for (var _i = 0, shaderIds_1 = shaderIds; _i < shaderIds_1.length; _i++) {
            var id = shaderIds_1[_i];
            var shader = this.shaders.get(id);
            if (shader) {
                shaders.push(shader);
            }
        }
        return shaders;
    };
    ShaderLibrary.prototype.listCategories = function () {
        return Array.from(this.categories.keys());
    };
    ShaderLibrary.prototype.listAll = function () {
        return Array.from(this.shaders.values());
    };
    ShaderLibrary.prototype.clear = function () {
        this.shaders.clear();
        this.categories.clear();
    };
    return ShaderLibrary;
}());
exports.ShaderLibrary = ShaderLibrary;
