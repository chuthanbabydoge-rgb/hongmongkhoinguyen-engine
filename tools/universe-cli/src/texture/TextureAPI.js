"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseTextureSDK = void 0;
var BaseTextureSDK = /** @class */ (function () {
    function BaseTextureSDK() {
        this.templates = new Map();
        this.generators = new Map();
        this.builders = new Map();
    }
    BaseTextureSDK.prototype.registerTemplate = function (template) {
        this.templates.set(template.name, template);
    };
    BaseTextureSDK.prototype.registerGenerator = function (generator) {
        this.generators.set(generator.name, generator);
    };
    BaseTextureSDK.prototype.registerBuilder = function (builder) {
        this.builders.set(builder.name, builder);
    };
    BaseTextureSDK.prototype.unregisterTemplate = function (name) {
        this.templates.delete(name);
    };
    BaseTextureSDK.prototype.unregisterGenerator = function (name) {
        this.generators.delete(name);
    };
    BaseTextureSDK.prototype.unregisterBuilder = function (name) {
        this.builders.delete(name);
    };
    BaseTextureSDK.prototype.getTemplates = function () {
        return Array.from(this.templates.values());
    };
    BaseTextureSDK.prototype.getGenerators = function () {
        return Array.from(this.generators.values());
    };
    BaseTextureSDK.prototype.getBuilders = function () {
        return Array.from(this.builders.values());
    };
    return BaseTextureSDK;
}());
exports.BaseTextureSDK = BaseTextureSDK;
