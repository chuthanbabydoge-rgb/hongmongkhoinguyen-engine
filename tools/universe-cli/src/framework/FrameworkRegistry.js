"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkRegistry = void 0;
var FrameworkRegistry = /** @class */ (function () {
    function FrameworkRegistry() {
        this.frameworks = new Map();
    }
    FrameworkRegistry.prototype.register = function (framework) {
        this.frameworks.set(framework.id, framework);
    };
    FrameworkRegistry.prototype.unregister = function (frameworkId) {
        return this.frameworks.delete(frameworkId);
    };
    FrameworkRegistry.prototype.get = function (frameworkId) {
        return this.frameworks.get(frameworkId);
    };
    FrameworkRegistry.prototype.getByName = function (name) {
        for (var _i = 0, _a = this.frameworks.values(); _i < _a.length; _i++) {
            var framework = _a[_i];
            if (framework.name === name) {
                return framework;
            }
        }
        return undefined;
    };
    FrameworkRegistry.prototype.getAll = function () {
        return Array.from(this.frameworks.values());
    };
    FrameworkRegistry.prototype.has = function (frameworkId) {
        return this.frameworks.has(frameworkId);
    };
    FrameworkRegistry.prototype.hasName = function (name) {
        return this.getByName(name) !== undefined;
    };
    FrameworkRegistry.prototype.enable = function (frameworkId) {
        var framework = this.frameworks.get(frameworkId);
        if (framework) {
            framework.enabled = true;
            return true;
        }
        return false;
    };
    FrameworkRegistry.prototype.disable = function (frameworkId) {
        var framework = this.frameworks.get(frameworkId);
        if (framework) {
            framework.enabled = false;
            return true;
        }
        return false;
    };
    FrameworkRegistry.prototype.clear = function () {
        this.frameworks.clear();
    };
    return FrameworkRegistry;
}());
exports.FrameworkRegistry = FrameworkRegistry;
