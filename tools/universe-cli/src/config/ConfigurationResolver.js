"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigurationResolver = void 0;
var ConfigurationResolver = /** @class */ (function () {
    function ConfigurationResolver(registry) {
        this.registry = registry;
    }
    ConfigurationResolver.prototype.resolve = function (key, scope) {
        if (scope) {
            var registrations = this.registry.getByScope(scope);
            for (var _i = 0, registrations_1 = registrations; _i < registrations_1.length; _i++) {
                var registration = registrations_1[_i];
                if (key in registration.data) {
                    return registration.data[key];
                }
            }
        }
        for (var _a = 0, _b = this.registry.getAll().values(); _a < _b.length; _a++) {
            var registration = _b[_a];
            if (key in registration.data) {
                return registration.data[key];
            }
        }
        return undefined;
    };
    ConfigurationResolver.prototype.resolveAll = function (scope) {
        var merged = {};
        if (scope) {
            var registrations = this.registry.getByScope(scope);
            for (var _i = 0, registrations_2 = registrations; _i < registrations_2.length; _i++) {
                var registration = registrations_2[_i];
                Object.assign(merged, registration.data);
            }
        }
        else {
            for (var _a = 0, _b = this.registry.getAll().values(); _a < _b.length; _a++) {
                var registration = _b[_a];
                Object.assign(merged, registration.data);
            }
        }
        return merged;
    };
    ConfigurationResolver.prototype.resolveWithPrefix = function (prefix, scope) {
        var all = this.resolveAll(scope);
        var result = {};
        for (var _i = 0, _a = Object.entries(all); _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], value = _b[1];
            if (key.startsWith(prefix)) {
                var newKey = key.slice(prefix.length);
                result[newKey] = value;
            }
        }
        return result;
    };
    return ConfigurationResolver;
}());
exports.ConfigurationResolver = ConfigurationResolver;
