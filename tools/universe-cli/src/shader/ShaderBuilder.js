"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderBuilder = void 0;
var Shader_js_1 = require("./Shader.js");
var ShaderBuilder = /** @class */ (function () {
    function ShaderBuilder() {
        this.shader = null;
        this.reset();
    }
    ShaderBuilder.prototype.reset = function () {
        this.shader = null;
    };
    ShaderBuilder.prototype.setName = function (name) {
        if (this.shader) {
            this.shader.name = name;
        }
        return this;
    };
    ShaderBuilder.prototype.setStage = function (stage) {
        if (this.shader) {
            this.shader.stage = stage;
        }
        return this;
    };
    ShaderBuilder.prototype.setLanguage = function (language) {
        if (this.shader) {
            this.shader.language = language;
        }
        return this;
    };
    ShaderBuilder.prototype.setSource = function (source) {
        if (this.shader) {
            this.shader.source = source;
        }
        return this;
    };
    ShaderBuilder.prototype.setEntryPoint = function (entryPoint) {
        if (this.shader) {
            this.shader.entryPoint = entryPoint;
        }
        return this;
    };
    ShaderBuilder.prototype.setTarget = function (target) {
        if (this.shader) {
            this.shader.target = target;
        }
        return this;
    };
    ShaderBuilder.prototype.build = function (name, stage, language) {
        this.shader = {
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
        return this.shader;
    };
    ShaderBuilder.prototype.getShader = function () {
        return this.shader;
    };
    return ShaderBuilder;
}());
exports.ShaderBuilder = ShaderBuilder;
