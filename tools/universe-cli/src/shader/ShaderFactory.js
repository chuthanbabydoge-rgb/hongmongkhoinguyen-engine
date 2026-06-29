"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderFactory = void 0;
var Shader_js_1 = require("./Shader.js");
var ShaderFactory = /** @class */ (function () {
    function ShaderFactory() {
    }
    ShaderFactory.prototype.create = function (name, stage, language) {
        return {
            id: (0, Shader_js_1.createShaderId)(),
            name: name,
            stage: stage,
            language: language,
            source: "",
            entryPoint: "main",
            target: "Vulkan",
            compiled: false,
            validated: false,
            reflected: false
        };
    };
    ShaderFactory.prototype.clone = function (shader) {
        return __assign(__assign({}, shader), { id: (0, Shader_js_1.createShaderId)() });
    };
    ShaderFactory.prototype.destroy = function (shader) {
        // Cleanup if needed
    };
    return ShaderFactory;
}());
exports.ShaderFactory = ShaderFactory;
