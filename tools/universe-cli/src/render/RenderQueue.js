"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderQueue = void 0;
var RenderQueue = /** @class */ (function () {
    function RenderQueue() {
        this.items = new Map();
        this.sortMode = "FrontToBack";
        this.items.set("Opaque", []);
        this.items.set("Transparent", []);
        this.items.set("Overlay", []);
        this.items.set("UI", []);
        this.items.set("Custom", []);
    }
    RenderQueue.prototype.enqueue = function (item) {
        var queue = this.items.get(item.queue);
        if (queue) {
            queue.push(item);
        }
    };
    RenderQueue.prototype.dequeue = function (queueType) {
        var queue = this.items.get(queueType);
        return queue === null || queue === void 0 ? void 0 : queue.shift();
    };
    RenderQueue.prototype.sort = function (mode) {
        if (mode === void 0) { mode = this.sortMode; }
        this.sortMode = mode;
        for (var _i = 0, _a = this.items.values(); _i < _a.length; _i++) {
            var queue = _a[_i];
            this.sortQueue(queue, mode);
        }
    };
    RenderQueue.prototype.sortQueue = function (queue, mode) {
        switch (mode) {
            case "FrontToBack":
                queue.sort(function (a, b) { return a.distance - b.distance; });
                break;
            case "BackToFront":
                queue.sort(function (a, b) { return b.distance - a.distance; });
                break;
            case "Material":
                queue.sort(function (a, b) { return a.material.localeCompare(b.material); });
                break;
            case "Shader":
                queue.sort(function (a, b) { return a.shader.localeCompare(b.shader); });
                break;
            case "Priority":
                queue.sort(function (a, b) { return b.priority - a.priority; });
                break;
            case "Distance":
                queue.sort(function (a, b) { return a.distance - b.distance; });
                break;
        }
    };
    RenderQueue.prototype.clear = function (queueType) {
        if (queueType) {
            this.items.set(queueType, []);
        }
        else {
            for (var _i = 0, _a = this.items.keys(); _i < _a.length; _i++) {
                var key = _a[_i];
                this.items.set(key, []);
            }
        }
    };
    RenderQueue.prototype.count = function (queueType) {
        var _a, _b;
        if (queueType) {
            return (_b = (_a = this.items.get(queueType)) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0;
        }
        var total = 0;
        for (var _i = 0, _c = this.items.values(); _i < _c.length; _i++) {
            var queue = _c[_i];
            total += queue.length;
        }
        return total;
    };
    RenderQueue.prototype.getQueue = function (queueType) {
        var _a;
        return (_a = this.items.get(queueType)) !== null && _a !== void 0 ? _a : [];
    };
    RenderQueue.prototype.getAllItems = function () {
        var all = [];
        for (var _i = 0, _a = this.items.values(); _i < _a.length; _i++) {
            var queue = _a[_i];
            all.push.apply(all, queue);
        }
        return all;
    };
    return RenderQueue;
}());
exports.RenderQueue = RenderQueue;
