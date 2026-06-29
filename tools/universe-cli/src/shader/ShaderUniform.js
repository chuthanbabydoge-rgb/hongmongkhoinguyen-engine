"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderUniformManager = void 0;
var ShaderUniformManager = /** @class */ (function () {
    function ShaderUniformManager() {
        this.uniforms = new Map();
    }
    ShaderUniformManager.prototype.addUniform = function (uniform) {
        this.uniforms.set(uniform.name, uniform);
    };
    ShaderUniformManager.prototype.getUniform = function (name) {
        return this.uniforms.get(name);
    };
    ShaderUniformManager.prototype.setUniform = function (name, value) {
        var uniform = this.uniforms.get(name);
        if (uniform) {
            uniform.value = value;
        }
    };
    ShaderUniformManager.prototype.listUniforms = function () {
        return Array.from(this.uniforms.values());
    };
    ShaderUniformManager.prototype.clear = function () {
        this.uniforms.clear();
    };
    return ShaderUniformManager;
}());
exports.ShaderUniformManager = ShaderUniformManager;
