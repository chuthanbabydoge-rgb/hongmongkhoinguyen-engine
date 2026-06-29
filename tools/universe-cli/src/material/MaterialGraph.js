"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialGraph = void 0;
var MaterialGraph = /** @class */ (function () {
    function MaterialGraph() {
        this.nodes = new Map();
        this.edges = [];
    }
    MaterialGraph.prototype.addNode = function (node) {
        this.nodes.set(node.id, node);
    };
    MaterialGraph.prototype.removeNode = function (nodeId) {
        this.nodes.delete(nodeId);
        this.edges = this.edges.filter(function (edge) { return edge.from !== nodeId && edge.to !== nodeId; });
    };
    MaterialGraph.prototype.getNode = function (nodeId) {
        return this.nodes.get(nodeId);
    };
    MaterialGraph.prototype.addEdge = function (edge) {
        this.edges.push(edge);
    };
    MaterialGraph.prototype.removeEdge = function (from, to) {
        this.edges = this.edges.filter(function (edge) { return !(edge.from === from && edge.to === to); });
    };
    MaterialGraph.prototype.getNodes = function () {
        return Array.from(this.nodes.values());
    };
    MaterialGraph.prototype.getEdges = function () {
        return this.edges;
    };
    MaterialGraph.prototype.clear = function () {
        this.nodes.clear();
        this.edges = [];
    };
    MaterialGraph.prototype.validate = function () {
        for (var _i = 0, _a = this.edges; _i < _a.length; _i++) {
            var edge = _a[_i];
            var fromNode = this.nodes.get(edge.from);
            var toNode = this.nodes.get(edge.to);
            if (!fromNode || !toNode) {
                return false;
            }
        }
        return true;
    };
    return MaterialGraph;
}());
exports.MaterialGraph = MaterialGraph;
