"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRendererSDK = void 0;
var BaseRendererSDK = /** @class */ (function () {
    function BaseRendererSDK() {
        this.templates = new Map();
        this.generators = new Map();
        this.builders = new Map();
    }
    BaseRendererSDK.prototype.registerTemplate = function (template) {
        this.templates.set(template.name, template);
    };
    BaseRendererSDK.prototype.registerGenerator = function (generator) {
        this.generators.set(generator.name, generator);
    };
    BaseRendererSDK.prototype.registerBuilder = function (builder) {
        this.builders.set(builder.name, builder);
    };
    BaseRendererSDK.prototype.unregisterTemplate = function (name) {
        this.templates.delete(name);
    };
    BaseRendererSDK.prototype.unregisterGenerator = function (name) {
        this.generators.delete(name);
    };
    BaseRendererSDK.prototype.unregisterBuilder = function (name) {
        this.builders.delete(name);
    };
    BaseRendererSDK.prototype.getTemplates = function () {
        return Array.from(this.templates.values());
    };
    BaseRendererSDK.prototype.getGenerators = function () {
        return Array.from(this.generators.values());
    };
    BaseRendererSDK.prototype.getBuilders = function () {
        return Array.from(this.builders.values());
    };
    return BaseRendererSDK;
}());
exports.BaseRendererSDK = BaseRendererSDK;
