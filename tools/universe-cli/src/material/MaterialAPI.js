"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseMaterialSDK = void 0;
var BaseMaterialSDK = /** @class */ (function () {
    function BaseMaterialSDK() {
        this.templates = new Map();
        this.generators = new Map();
        this.builders = new Map();
    }
    BaseMaterialSDK.prototype.registerTemplate = function (template) {
        this.templates.set(template.name, template);
    };
    BaseMaterialSDK.prototype.registerGenerator = function (generator) {
        this.generators.set(generator.name, generator);
    };
    BaseMaterialSDK.prototype.registerBuilder = function (builder) {
        this.builders.set(builder.name, builder);
    };
    BaseMaterialSDK.prototype.unregisterTemplate = function (name) {
        this.templates.delete(name);
    };
    BaseMaterialSDK.prototype.unregisterGenerator = function (name) {
        this.generators.delete(name);
    };
    BaseMaterialSDK.prototype.unregisterBuilder = function (name) {
        this.builders.delete(name);
    };
    BaseMaterialSDK.prototype.getTemplates = function () {
        return Array.from(this.templates.values());
    };
    BaseMaterialSDK.prototype.getGenerators = function () {
        return Array.from(this.generators.values());
    };
    BaseMaterialSDK.prototype.getBuilders = function () {
        return Array.from(this.builders.values());
    };
    return BaseMaterialSDK;
}());
exports.BaseMaterialSDK = BaseMaterialSDK;
