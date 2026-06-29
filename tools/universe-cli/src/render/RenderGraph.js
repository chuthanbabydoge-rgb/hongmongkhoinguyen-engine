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
exports.RenderGraph = void 0;
var RenderGraph = /** @class */ (function () {
    function RenderGraph() {
        this.nodes = new Map();
        this.edges = [];
        this.compiled = false;
    }
    RenderGraph.prototype.createNode = function (id, type, data) {
        if (data === void 0) { data = null; }
        var node = { id: id, type: type, data: data };
        this.nodes.set(id, node);
        this.compiled = false;
        return node;
    };
    RenderGraph.prototype.connect = function (from, to, type) {
        this.edges.push({ from: from, to: to, type: type });
        this.compiled = false;
    };
    RenderGraph.prototype.disconnect = function (from, to) {
        var index = this.edges.findIndex(function (e) { return e.from === from && e.to === to; });
        if (index !== -1) {
            this.edges.splice(index, 1);
            this.compiled = false;
            return true;
        }
        return false;
    };
    RenderGraph.prototype.compile = function () {
        this.compiled = true;
        return this.validate();
    };
    RenderGraph.prototype.execute = function () {
        if (!this.compiled) {
            this.compile();
        }
        // Placeholder for graph execution
    };
    RenderGraph.prototype.validate = function () {
        return !this.hasCycles();
    };
    RenderGraph.prototype.hasCycles = function () {
        var _this = this;
        var visited = new Set();
        var recursionStack = new Set();
        var hasCycle = function (nodeId) {
            visited.add(nodeId);
            recursionStack.add(nodeId);
            var outgoing = _this.edges.filter(function (e) { return e.from === nodeId; });
            for (var _i = 0, outgoing_1 = outgoing; _i < outgoing_1.length; _i++) {
                var edge = outgoing_1[_i];
                if (!visited.has(edge.to)) {
                    if (hasCycle(edge.to))
                        return true;
                }
                else if (recursionStack.has(edge.to)) {
                    return true;
                }
            }
            recursionStack.delete(nodeId);
            return false;
        };
        for (var _i = 0, _a = this.nodes.keys(); _i < _a.length; _i++) {
            var nodeId = _a[_i];
            if (!visited.has(nodeId)) {
                if (hasCycle(nodeId))
                    return true;
            }
        }
        return false;
    };
    RenderGraph.prototype.getNodes = function () {
        return Array.from(this.nodes.values());
    };
    RenderGraph.prototype.getEdges = function () {
        return __spreadArray([], this.edges, true);
    };
    RenderGraph.prototype.clear = function () {
        this.nodes.clear();
        this.edges = [];
        this.compiled = false;
    };
    return RenderGraph;
}());
exports.RenderGraph = RenderGraph;
