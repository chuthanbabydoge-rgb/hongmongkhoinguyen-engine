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
exports.WorldEnvironmentManager = void 0;
var WorldEnvironmentManager = /** @class */ (function () {
    function WorldEnvironmentManager(environment) {
        this.environment = environment;
    }
    WorldEnvironmentManager.prototype.setGravity = function (gravity) {
        this.environment.gravity = gravity;
    };
    WorldEnvironmentManager.prototype.setAmbientLight = function (ambient) {
        this.environment.ambientLight = ambient;
    };
    WorldEnvironmentManager.prototype.setSkybox = function (skybox) {
        this.environment.skybox = skybox;
    };
    WorldEnvironmentManager.prototype.setFog = function (enabled, density, color) {
        this.environment.fog = { enabled: enabled, density: density, color: color };
    };
    WorldEnvironmentManager.prototype.setWind = function (wind) {
        this.environment.wind = wind;
    };
    WorldEnvironmentManager.prototype.setTemperature = function (temperature) {
        this.environment.temperature = temperature;
    };
    WorldEnvironmentManager.prototype.getEnvironment = function () {
        return __assign({}, this.environment);
    };
    return WorldEnvironmentManager;
}());
exports.WorldEnvironmentManager = WorldEnvironmentManager;
