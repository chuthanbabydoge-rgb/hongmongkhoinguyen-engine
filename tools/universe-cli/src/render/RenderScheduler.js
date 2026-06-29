"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderScheduler = void 0;
var RenderScheduler = /** @class */ (function () {
    function RenderScheduler() {
        this.dependencies = new Map();
    }
    RenderScheduler.prototype.addDependency = function (dependency) {
        this.dependencies.set(dependency.passId, dependency);
    };
    RenderScheduler.prototype.removeDependency = function (passId) {
        return this.dependencies.delete(passId);
    };
    RenderScheduler.prototype.schedule = function (passIds) {
        var sorted = this.topologicalSort(passIds);
        return sorted;
    };
    RenderScheduler.prototype.topologicalSort = function (passIds) {
        var _this = this;
        var visited = new Set();
        var result = [];
        var visit = function (passId) {
            if (visited.has(passId))
                return;
            visited.add(passId);
            var dep = _this.dependencies.get(passId);
            if (dep) {
                for (var _i = 0, _a = dep.after; _i < _a.length; _i++) {
                    var afterId = _a[_i];
                    visit(afterId);
                }
            }
            result.push(passId);
        };
        for (var _i = 0, passIds_1 = passIds; _i < passIds_1.length; _i++) {
            var passId = passIds_1[_i];
            visit(passId);
        }
        return result;
    };
    RenderScheduler.prototype.getDependencies = function (passId) {
        return this.dependencies.get(passId);
    };
    RenderScheduler.prototype.clear = function () {
        this.dependencies.clear();
    };
    return RenderScheduler;
}());
exports.RenderScheduler = RenderScheduler;
