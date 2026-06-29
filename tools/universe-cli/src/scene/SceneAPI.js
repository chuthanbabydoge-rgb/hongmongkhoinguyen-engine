"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseSceneSDK = void 0;
var BaseSceneSDK = /** @class */ (function () {
    function BaseSceneSDK() {
        this.templates = new Map();
        this.generators = new Map();
        this.importers = new Map();
        this.exporters = new Map();
        this.builders = new Map();
        this.validators = new Map();
    }
    BaseSceneSDK.prototype.registerTemplate = function (template) {
        this.templates.set(template.name, template);
    };
    BaseSceneSDK.prototype.registerGenerator = function (generator) {
        this.generators.set(generator.name, generator);
    };
    BaseSceneSDK.prototype.registerImporter = function (importer) {
        this.importers.set(importer.name, importer);
    };
    BaseSceneSDK.prototype.registerExporter = function (exporter) {
        this.exporters.set(exporter.name, exporter);
    };
    BaseSceneSDK.prototype.registerBuilder = function (builder) {
        this.builders.set(builder.name, builder);
    };
    BaseSceneSDK.prototype.registerValidator = function (validator) {
        this.validators.set(validator.name, validator);
    };
    BaseSceneSDK.prototype.unregisterTemplate = function (name) {
        this.templates.delete(name);
    };
    BaseSceneSDK.prototype.unregisterGenerator = function (name) {
        this.generators.delete(name);
    };
    BaseSceneSDK.prototype.unregisterImporter = function (name) {
        this.importers.delete(name);
    };
    BaseSceneSDK.prototype.unregisterExporter = function (name) {
        this.exporters.delete(name);
    };
    BaseSceneSDK.prototype.unregisterBuilder = function (name) {
        this.builders.delete(name);
    };
    BaseSceneSDK.prototype.unregisterValidator = function (name) {
        this.validators.delete(name);
    };
    BaseSceneSDK.prototype.getTemplates = function () {
        return Array.from(this.templates.values());
    };
    BaseSceneSDK.prototype.getGenerators = function () {
        return Array.from(this.generators.values());
    };
    BaseSceneSDK.prototype.getImporters = function () {
        return Array.from(this.importers.values());
    };
    BaseSceneSDK.prototype.getExporters = function () {
        return Array.from(this.exporters.values());
    };
    BaseSceneSDK.prototype.getBuilders = function () {
        return Array.from(this.builders.values());
    };
    BaseSceneSDK.prototype.getValidators = function () {
        return Array.from(this.validators.values());
    };
    return BaseSceneSDK;
}());
exports.BaseSceneSDK = BaseSceneSDK;
