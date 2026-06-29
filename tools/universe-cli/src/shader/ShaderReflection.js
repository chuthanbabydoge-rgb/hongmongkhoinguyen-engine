"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderReflection = void 0;
var ShaderReflection = /** @class */ (function () {
    function ShaderReflection() {
        this.reflectionData = new Map();
    }
    ShaderReflection.prototype.reflect = function (shader) {
        try {
            // Placeholder for actual reflection
            var data = {
                inputs: [],
                outputs: [],
                uniforms: [],
                buffers: [],
                textures: [],
                samplers: [],
                bindings: [],
                descriptorSets: [],
                pushConstants: [],
                workgroupSize: [0, 0, 0]
            };
            this.reflectionData.set(shader.id, data);
            return true;
        }
        catch (_a) {
            return false;
        }
    };
    ShaderReflection.prototype.getReflection = function (shaderId) {
        return this.reflectionData.get(shaderId);
    };
    ShaderReflection.prototype.getInputAttributes = function (shaderId) {
        var _a, _b;
        return (_b = (_a = this.reflectionData.get(shaderId)) === null || _a === void 0 ? void 0 : _a.inputs) !== null && _b !== void 0 ? _b : [];
    };
    ShaderReflection.prototype.getOutputAttributes = function (shaderId) {
        var _a, _b;
        return (_b = (_a = this.reflectionData.get(shaderId)) === null || _a === void 0 ? void 0 : _a.outputs) !== null && _b !== void 0 ? _b : [];
    };
    ShaderReflection.prototype.getUniforms = function (shaderId) {
        var _a, _b;
        return (_b = (_a = this.reflectionData.get(shaderId)) === null || _a === void 0 ? void 0 : _a.uniforms) !== null && _b !== void 0 ? _b : [];
    };
    ShaderReflection.prototype.getBindings = function (shaderId) {
        var _a, _b;
        return (_b = (_a = this.reflectionData.get(shaderId)) === null || _a === void 0 ? void 0 : _a.bindings) !== null && _b !== void 0 ? _b : [];
    };
    ShaderReflection.prototype.getDescriptorSets = function (shaderId) {
        var _a, _b;
        return (_b = (_a = this.reflectionData.get(shaderId)) === null || _a === void 0 ? void 0 : _a.descriptorSets) !== null && _b !== void 0 ? _b : [];
    };
    ShaderReflection.prototype.clear = function () {
        this.reflectionData.clear();
    };
    return ShaderReflection;
}());
exports.ShaderReflection = ShaderReflection;
