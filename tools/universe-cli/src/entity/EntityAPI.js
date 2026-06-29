"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseEntitySDK = void 0;
var BaseEntitySDK = /** @class */ (function () {
    function BaseEntitySDK() {
        this.templates = new Map();
        this.generators = new Map();
        this.componentTypes = new Map();
        this.builders = new Map();
        this.validators = new Map();
    }
    BaseEntitySDK.prototype.registerTemplate = function (template) {
        this.templates.set(template.name, template);
    };
    BaseEntitySDK.prototype.registerGenerator = function (generator) {
        this.generators.set(generator.name, generator);
    };
    BaseEntitySDK.prototype.registerComponentType = function (componentType) {
        this.componentTypes.set(componentType.name, componentType);
    };
    BaseEntitySDK.prototype.registerBuilder = function (builder) {
        this.builders.set(builder.name, builder);
    };
    BaseEntitySDK.prototype.registerValidator = function (validator) {
        this.validators.set(validator.name, validator);
    };
    BaseEntitySDK.prototype.unregisterTemplate = function (name) {
        this.templates.delete(name);
    };
    BaseEntitySDK.prototype.unregisterGenerator = function (name) {
        this.generators.delete(name);
    };
    BaseEntitySDK.prototype.unregisterComponentType = function (name) {
        this.componentTypes.delete(name);
    };
    BaseEntitySDK.prototype.unregisterBuilder = function (name) {
        this.builders.delete(name);
    };
    BaseEntitySDK.prototype.unregisterValidator = function (name) {
        this.validators.delete(name);
    };
    BaseEntitySDK.prototype.getTemplates = function () {
        return Array.from(this.templates.values());
    };
    BaseEntitySDK.prototype.getGenerators = function () {
        return Array.from(this.generators.values());
    };
    BaseEntitySDK.prototype.getComponentTypes = function () {
        return Array.from(this.componentTypes.values());
    };
    BaseEntitySDK.prototype.getBuilders = function () {
        return Array.from(this.builders.values());
    };
    BaseEntitySDK.prototype.getValidators = function () {
        return Array.from(this.validators.values());
    };
    return BaseEntitySDK;
}());
exports.BaseEntitySDK = BaseEntitySDK;
