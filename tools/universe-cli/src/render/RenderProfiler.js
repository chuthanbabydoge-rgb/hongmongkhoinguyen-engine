"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderProfiler = void 0;
var RenderProfiler = /** @class */ (function () {
    function RenderProfiler() {
        this.entries = [];
        this.stack = [];
        this.enabled = true;
    }
    RenderProfiler.prototype.enable = function () {
        this.enabled = true;
    };
    RenderProfiler.prototype.disable = function () {
        this.enabled = false;
    };
    RenderProfiler.prototype.begin = function (name) {
        if (!this.enabled)
            return;
        var entry = {
            name: name,
            startTime: performance.now(),
            endTime: 0,
            duration: 0,
            depth: this.stack.length
        };
        this.stack.push(entry);
    };
    RenderProfiler.prototype.end = function () {
        if (!this.enabled || this.stack.length === 0)
            return;
        var entry = this.stack.pop();
        if (entry) {
            entry.endTime = performance.now();
            entry.duration = entry.endTime - entry.startTime;
            this.entries.push(entry);
        }
    };
    RenderProfiler.prototype.push = function (name) {
        this.begin(name);
    };
    RenderProfiler.prototype.pop = function () {
        this.end();
    };
    RenderProfiler.prototype.report = function () {
        return __spreadArray([], this.entries, true);
    };
    RenderProfiler.prototype.clear = function () {
        this.entries = [];
        this.stack = [];
    };
    RenderProfiler.prototype.getReport = function () {
        var report = "Profiler Report:\n";
        for (var _i = 0, _a = this.entries; _i < _a.length; _i++) {
            var entry = _a[_i];
            var indent = "  ".repeat(entry.depth);
            report += "".concat(indent).concat(entry.name, ": ").concat(entry.duration.toFixed(2), "ms\n");
        }
        return report;
    };
    return RenderProfiler;
}());
exports.RenderProfiler = RenderProfiler;
