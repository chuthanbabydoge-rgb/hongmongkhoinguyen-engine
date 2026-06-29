"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RuntimeRegistry = void 0;
var RuntimeRegistry = /** @class */ (function () {
    function RuntimeRegistry() {
        this.tasks = new Map();
    }
    RuntimeRegistry.prototype.register = function (task) {
        if (this.tasks.has(task.id)) {
            throw new Error("Duplicate runtime task: ".concat(task.id));
        }
        this.tasks.set(task.id, task);
    };
    RuntimeRegistry.prototype.unregister = function (taskId) {
        this.tasks.delete(taskId);
    };
    RuntimeRegistry.prototype.find = function (taskId) {
        return this.tasks.get(taskId);
    };
    RuntimeRegistry.prototype.list = function () {
        return Array.from(this.tasks.values()).sort(function (left, right) { return left.priority - right.priority; });
    };
    return RuntimeRegistry;
}());
exports.RuntimeRegistry = RuntimeRegistry;
