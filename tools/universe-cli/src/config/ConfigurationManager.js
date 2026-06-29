"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigurationManager = exports.ConfigEvents = void 0;
var ConfigurationRegistry_js_1 = require("./ConfigurationRegistry.js");
var ConfigurationLoader_js_1 = require("./ConfigurationLoader.js");
var ConfigurationValidator_js_1 = require("./ConfigurationValidator.js");
var ConfigurationResolver_js_1 = require("./ConfigurationResolver.js");
var EventManager_js_1 = require("../events/EventManager.js");
var Environment_js_1 = require("./Environment.js");
exports.ConfigEvents = {
    ConfigurationLoaded: "configuration.loaded",
    ConfigurationChanged: "configuration.changed",
    ConfigurationReloaded: "configuration.reloaded",
    ConfigurationValidated: "configuration.validated"
};
var ConfigurationManager = /** @class */ (function () {
    function ConfigurationManager() {
        this.registry = new ConfigurationRegistry_js_1.ConfigurationRegistry();
        this.loader = new ConfigurationLoader_js_1.ConfigurationLoader();
        this.validator = new ConfigurationValidator_js_1.ConfigurationValidator();
        this.resolver = new ConfigurationResolver_js_1.ConfigurationResolver(this.registry);
        this.providers = new Map();
    }
    ConfigurationManager.getInstance = function () {
        if (!ConfigurationManager.instance) {
            ConfigurationManager.instance = new ConfigurationManager();
        }
        return ConfigurationManager.instance;
    };
    ConfigurationManager.reset = function () {
        ConfigurationManager.instance = new ConfigurationManager();
    };
    ConfigurationManager.prototype.load = function (options) {
        var _a, _b;
        var data = this.loader.loadConfigFiles((_a = options.root) !== null && _a !== void 0 ? _a : process.cwd(), options.scope, options.environment);
        var registration = {
            scope: options.scope,
            data: data,
            source: (_b = options.root) !== null && _b !== void 0 ? _b : process.cwd()
        };
        this.registry.register(options.scope, registration);
        EventManager_js_1.EventManager.getInstance().emit(exports.ConfigEvents.ConfigurationLoaded, { scope: options.scope }, "ConfigurationManager");
    };
    ConfigurationManager.prototype.reload = function (scope) {
        var registration = this.registry.get(scope);
        if (registration) {
            var data = this.loader.loadConfigFiles(registration.source, scope);
            registration.data = data;
            EventManager_js_1.EventManager.getInstance().emit(exports.ConfigEvents.ConfigurationReloaded, { scope: scope }, "ConfigurationManager");
        }
    };
    ConfigurationManager.prototype.save = function (scope, filePath) {
        var registration = this.registry.get(scope);
        if (registration) {
            this.loader.saveJson(filePath, registration.data);
        }
    };
    ConfigurationManager.prototype.get = function (key, scope) {
        return this.resolver.resolve(key, scope);
    };
    ConfigurationManager.prototype.set = function (key, value, scope) {
        var registration = this.registry.get(scope);
        if (registration) {
            registration.data[key] = value;
            EventManager_js_1.EventManager.getInstance().emit(exports.ConfigEvents.ConfigurationChanged, { key: key, scope: scope }, "ConfigurationManager");
        }
    };
    ConfigurationManager.prototype.has = function (key, scope) {
        return this.resolver.resolve(key, scope) !== undefined;
    };
    ConfigurationManager.prototype.remove = function (key, scope) {
        var registration = this.registry.get(scope);
        if (registration && key in registration.data) {
            delete registration.data[key];
            EventManager_js_1.EventManager.getInstance().emit(exports.ConfigEvents.ConfigurationChanged, { key: key, scope: scope }, "ConfigurationManager");
        }
    };
    ConfigurationManager.prototype.validate = function (scope, schema) {
        var registration = this.registry.get(scope);
        if (!registration) {
            return { valid: false, errors: ["No configuration found for scope: ".concat(scope)] };
        }
        var result = this.validator.validate(registration.data, schema);
        EventManager_js_1.EventManager.getInstance().emit(exports.ConfigEvents.ConfigurationValidated, { scope: scope, valid: result.valid }, "ConfigurationManager");
        return result;
    };
    ConfigurationManager.prototype.merge = function (sourceScope, targetScope) {
        var source = this.registry.get(sourceScope);
        var target = this.registry.get(targetScope);
        if (source && target) {
            Object.assign(target.data, source.data);
        }
    };
    ConfigurationManager.prototype.registerProvider = function (key, provider) {
        this.providers.set(key, provider);
    };
    ConfigurationManager.prototype.getProvider = function (key) {
        return this.providers.get(key);
    };
    ConfigurationManager.prototype.list = function (scope) {
        return this.resolver.resolveAll(scope);
    };
    ConfigurationManager.prototype.setEnvironment = function (env) {
        Environment_js_1.EnvironmentManager.getInstance().setEnvironment(env);
    };
    ConfigurationManager.prototype.getEnvironment = function () {
        return Environment_js_1.EnvironmentManager.getInstance().getEnvironment();
    };
    return ConfigurationManager;
}());
exports.ConfigurationManager = ConfigurationManager;
