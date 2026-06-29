"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateRegistry = void 0;
var TemplateRegistry = /** @class */ (function () {
    function TemplateRegistry() {
        this.templates = new Map();
    }
    TemplateRegistry.prototype.register = function (template) {
        this.templates.set(template.id, template);
    };
    TemplateRegistry.prototype.get = function (id) {
        return this.templates.get(id);
    };
    TemplateRegistry.prototype.list = function () {
        return Array.from(this.templates.values());
    };
    TemplateRegistry.prototype.searchClosest = function (id) {
        var lowerId = id.toLowerCase();
        var bestMatch = null;
        for (var _i = 0, _a = this.templates.values(); _i < _a.length; _i++) {
            var template = _a[_i];
            var score = this.distance(lowerId, template.id.toLowerCase());
            if (!bestMatch || score < bestMatch.score) {
                bestMatch = { id: template.id, score: score };
            }
        }
        return bestMatch ? bestMatch.id : null;
    };
    TemplateRegistry.prototype.distance = function (a, b) {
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
    return TemplateRegistry;
}());
exports.TemplateRegistry = TemplateRegistry;
