"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseWorldSDK = void 0;
var BaseWorldSDK = /** @class */ (function () {
    function BaseWorldSDK() {
        this.templates = new Map();
        this.generators = new Map();
        this.streamingStrategies = new Map();
        this.partitionStrategies = new Map();
        this.weatherSystems = new Map();
        this.terrainSystems = new Map();
        this.navigationSystems = new Map();
        this.lodSystems = new Map();
        this.builders = new Map();
        this.validators = new Map();
    }
    BaseWorldSDK.prototype.registerTemplate = function (template) {
        this.templates.set(template.name, template);
    };
    BaseWorldSDK.prototype.registerGenerator = function (generator) {
        this.generators.set(generator.name, generator);
    };
    BaseWorldSDK.prototype.registerStreamingStrategy = function (strategy) {
        this.streamingStrategies.set(strategy.name, strategy);
    };
    BaseWorldSDK.prototype.registerPartitionStrategy = function (strategy) {
        this.partitionStrategies.set(strategy.name, strategy);
    };
    BaseWorldSDK.prototype.registerWeatherSystem = function (system) {
        this.weatherSystems.set(system.name, system);
    };
    BaseWorldSDK.prototype.registerTerrainSystem = function (system) {
        this.terrainSystems.set(system.name, system);
    };
    BaseWorldSDK.prototype.registerNavigationSystem = function (system) {
        this.navigationSystems.set(system.name, system);
    };
    BaseWorldSDK.prototype.registerLODSystem = function (system) {
        this.lodSystems.set(system.name, system);
    };
    BaseWorldSDK.prototype.registerBuilder = function (builder) {
        this.builders.set(builder.name, builder);
    };
    BaseWorldSDK.prototype.registerValidator = function (validator) {
        this.validators.set(validator.name, validator);
    };
    BaseWorldSDK.prototype.unregisterTemplate = function (name) {
        this.templates.delete(name);
    };
    BaseWorldSDK.prototype.unregisterGenerator = function (name) {
        this.generators.delete(name);
    };
    BaseWorldSDK.prototype.unregisterStreamingStrategy = function (name) {
        this.streamingStrategies.delete(name);
    };
    BaseWorldSDK.prototype.unregisterPartitionStrategy = function (name) {
        this.partitionStrategies.delete(name);
    };
    BaseWorldSDK.prototype.unregisterWeatherSystem = function (name) {
        this.weatherSystems.delete(name);
    };
    BaseWorldSDK.prototype.unregisterTerrainSystem = function (name) {
        this.terrainSystems.delete(name);
    };
    BaseWorldSDK.prototype.unregisterNavigationSystem = function (name) {
        this.navigationSystems.delete(name);
    };
    BaseWorldSDK.prototype.unregisterLODSystem = function (name) {
        this.lodSystems.delete(name);
    };
    BaseWorldSDK.prototype.unregisterBuilder = function (name) {
        this.builders.delete(name);
    };
    BaseWorldSDK.prototype.unregisterValidator = function (name) {
        this.validators.delete(name);
    };
    BaseWorldSDK.prototype.getTemplates = function () {
        return Array.from(this.templates.values());
    };
    BaseWorldSDK.prototype.getGenerators = function () {
        return Array.from(this.generators.values());
    };
    BaseWorldSDK.prototype.getStreamingStrategies = function () {
        return Array.from(this.streamingStrategies.values());
    };
    BaseWorldSDK.prototype.getPartitionStrategies = function () {
        return Array.from(this.partitionStrategies.values());
    };
    BaseWorldSDK.prototype.getWeatherSystems = function () {
        return Array.from(this.weatherSystems.values());
    };
    BaseWorldSDK.prototype.getTerrainSystems = function () {
        return Array.from(this.terrainSystems.values());
    };
    BaseWorldSDK.prototype.getNavigationSystems = function () {
        return Array.from(this.navigationSystems.values());
    };
    BaseWorldSDK.prototype.getLODSystems = function () {
        return Array.from(this.lodSystems.values());
    };
    BaseWorldSDK.prototype.getBuilders = function () {
        return Array.from(this.builders.values());
    };
    BaseWorldSDK.prototype.getValidators = function () {
        return Array.from(this.validators.values());
    };
    return BaseWorldSDK;
}());
exports.BaseWorldSDK = BaseWorldSDK;
