"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkRegistry = void 0;
var FrameworkRegistry = /** @class */ (function () {
    function FrameworkRegistry() {
        this.frameworks = new Map();
    }
    FrameworkRegistry.prototype.register = function (framework) {
        if (this.frameworks.has(framework.id)) {
            throw new Error("Duplicate framework id detected: ".concat(framework.id));
        }
        this.frameworks.set(framework.id, framework);
    };
    FrameworkRegistry.prototype.unregister = function (frameworkId) {
        this.frameworks.delete(frameworkId);
    };
    FrameworkRegistry.prototype.find = function (frameworkId) {
        return this.frameworks.get(frameworkId);
    };
    FrameworkRegistry.prototype.list = function () {
        return Array.from(this.frameworks.values());
    };
    FrameworkRegistry.prototype.has = function (frameworkId) {
        return this.frameworks.has(frameworkId);
    };
    FrameworkRegistry.prototype.suggest = function (frameworkId) {
        var _a;
        var lowerId = frameworkId.toLowerCase();
        var best = null;
        for (var _i = 0, _b = this.frameworks.values(); _i < _b.length; _i++) {
            var framework = _b[_i];
            var score = this.distance(lowerId, framework.id.toLowerCase());
            if (!best || score < best.score) {
                best = { id: framework.id, score: score };
            }
        }
        return (_a = best === null || best === void 0 ? void 0 : best.id) !== null && _a !== void 0 ? _a : null;
    };
    FrameworkRegistry.prototype.distance = function (a, b) {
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
    return FrameworkRegistry;
}());
exports.FrameworkRegistry = FrameworkRegistry;
