"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseShaderSDK = void 0;
var BaseShaderSDK = /** @class */ (function () {
    function BaseShaderSDK() {
        this.templates = new Map();
        this.generators = new Map();
        this.builders = new Map();
    }
    BaseShaderSDK.prototype.registerTemplate = function (template) {
        this.templates.set(template.name, template);
    };
    BaseShaderSDK.prototype.registerGenerator = function (generator) {
        this.generators.set(generator.name, generator);
    };
    BaseShaderSDK.prototype.registerBuilder = function (builder) {
        this.builders.set(builder.name, builder);
    };
    BaseShaderSDK.prototype.unregisterTemplate = function (name) {
        this.templates.delete(name);
    };
    BaseShaderSDK.prototype.unregisterGenerator = function (name) {
        this.generators.delete(name);
    };
    BaseShaderSDK.prototype.unregisterBuilder = function (name) {
        this.builders.delete(name);
    };
    BaseShaderSDK.prototype.getTemplates = function () {
        return Array.from(this.templates.values());
    };
    BaseShaderSDK.prototype.getGenerators = function () {
        return Array.from(this.generators.values());
    };
    BaseShaderSDK.prototype.getBuilders = function () {
        return Array.from(this.builders.values());
    };
    return BaseShaderSDK;
}());
exports.BaseShaderSDK = BaseShaderSDK;
