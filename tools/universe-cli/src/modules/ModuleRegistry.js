"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleRegistry = void 0;
var ModuleRegistry = /** @class */ (function () {
    function ModuleRegistry() {
        this.modules = new Map();
    }
    ModuleRegistry.prototype.register = function (module) {
        if (this.modules.has(module.id)) {
            throw new Error("Duplicate module id detected: ".concat(module.id));
        }
        this.modules.set(module.id, module);
    };
    ModuleRegistry.prototype.unregister = function (moduleId) {
        this.modules.delete(moduleId);
    };
    ModuleRegistry.prototype.find = function (moduleId) {
        return this.modules.get(moduleId);
    };
    ModuleRegistry.prototype.list = function () {
        return Array.from(this.modules.values());
    };
    ModuleRegistry.prototype.has = function (moduleId) {
        return this.modules.has(moduleId);
    };
    ModuleRegistry.prototype.suggest = function (moduleId) {
        var _a;
        var lowerId = moduleId.toLowerCase();
        var best = null;
        for (var _i = 0, _b = this.modules.values(); _i < _b.length; _i++) {
            var module_1 = _b[_i];
            var score = this.distance(lowerId, module_1.id.toLowerCase());
            if (!best || score < best.score) {
                best = { id: module_1.id, score: score };
            }
        }
        return (_a = best === null || best === void 0 ? void 0 : best.id) !== null && _a !== void 0 ? _a : null;
    };
    ModuleRegistry.prototype.distance = function (a, b) {
        var matrix = [];
        for (var i = 0; i <= a.length; i++) {
            matrix[i] = [i];
        }
        for (var j = 0; j <= b.length; j++) {
            matrix[0][j] = j;
        }
        for (var i = 1; i <= a.length; i++) {
            for (var j = 1; j <= b.length; j++) {
                matrix[i][j] = Math.min(matrix[i - 1][j] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            }
        }
        return matrix[a.length][b.length];
    };
    return ModuleRegistry;
}());
exports.ModuleRegistry = ModuleRegistry;
