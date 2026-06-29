"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseConfigurationProvider = void 0;
var BaseConfigurationProvider = /** @class */ (function () {
    function BaseConfigurationProvider(scope, environment) {
        this.scope = scope;
        this.environment = environment;
        this.data = {};
    }
    BaseConfigurationProvider.prototype.getScope = function () {
        return this.scope;
    };
    BaseConfigurationProvider.prototype.get = function (key) {
        return this.data[key];
    };
    BaseConfigurationProvider.prototype.set = function (key, value) {
        this.data[key] = value;
    };
    BaseConfigurationProvider.prototype.has = function (key) {
        return key in this.data;
    };
    BaseConfigurationProvider.prototype.remove = function (key) {
        delete this.data[key];
    };
    BaseConfigurationProvider.prototype.validate = function (schema) {
        this.schema = schema;
        var ConfigurationValidator = require("./ConfigurationValidator.js").ConfigurationValidator;
        var validator = new ConfigurationValidator();
        var result = validator.validate(this.data, schema);
        return result.valid;
    };
    BaseConfigurationProvider.prototype.getData = function () {
        return __assign({}, this.data);
    };
    BaseConfigurationProvider.prototype.setData = function (data) {
        this.data = __assign({}, data);
    };
    return BaseConfigurationProvider;
}());
exports.BaseConfigurationProvider = BaseConfigurationProvider;
