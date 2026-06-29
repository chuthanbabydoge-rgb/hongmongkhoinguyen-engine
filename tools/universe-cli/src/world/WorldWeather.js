"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldWeather = void 0;
var WorldWeather = /** @class */ (function () {
    function WorldWeather() {
        this.currentWeather = "sunny";
        this.weatherSystems = new Map();
    }
    WorldWeather.prototype.setWeather = function (type) {
        this.currentWeather = type;
    };
    WorldWeather.prototype.getWeather = function () {
        return this.currentWeather;
    };
    WorldWeather.prototype.registerWeatherSystem = function (type, system) {
        this.weatherSystems.set(type, system);
    };
    WorldWeather.prototype.apply = function (world) {
        var system = this.weatherSystems.get(this.currentWeather);
        if (system) {
            // Apply weather system
        }
    };
    WorldWeather.prototype.transitionTo = function (type, duration) {
        // Transition weather over duration
    };
    return WorldWeather;
}());
exports.WorldWeather = WorldWeather;
