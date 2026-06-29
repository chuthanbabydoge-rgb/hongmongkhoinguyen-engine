"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseAssetSDK = void 0;
var BaseAssetSDK = /** @class */ (function () {
    function BaseAssetSDK() {
        this.importers = new Map();
        this.exporters = new Map();
        this.compilers = new Map();
        this.pipelines = new Map();
    }
    BaseAssetSDK.prototype.registerImporter = function (importer) {
        this.importers.set(importer.name, importer);
    };
    BaseAssetSDK.prototype.registerExporter = function (exporter) {
        this.exporters.set(exporter.name, exporter);
    };
    BaseAssetSDK.prototype.registerCompiler = function (compiler) {
        this.compilers.set(compiler.name, compiler);
    };
    BaseAssetSDK.prototype.registerPipeline = function (pipeline) {
        this.pipelines.set(pipeline.name, pipeline);
    };
    BaseAssetSDK.prototype.unregisterImporter = function (name) {
        this.importers.delete(name);
    };
    BaseAssetSDK.prototype.unregisterExporter = function (name) {
        this.exporters.delete(name);
    };
    BaseAssetSDK.prototype.unregisterCompiler = function (name) {
        this.compilers.delete(name);
    };
    BaseAssetSDK.prototype.unregisterPipeline = function (name) {
        this.pipelines.delete(name);
    };
    BaseAssetSDK.prototype.getImporters = function () {
        return Array.from(this.importers.values());
    };
    BaseAssetSDK.prototype.getExporters = function () {
        return Array.from(this.exporters.values());
    };
    BaseAssetSDK.prototype.getCompilers = function () {
        return Array.from(this.compilers.values());
    };
    BaseAssetSDK.prototype.getPipelines = function () {
        return Array.from(this.pipelines.values());
    };
    return BaseAssetSDK;
}());
exports.BaseAssetSDK = BaseAssetSDK;
