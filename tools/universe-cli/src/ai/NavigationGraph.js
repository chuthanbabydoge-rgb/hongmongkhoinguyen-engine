"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.NavigationEdge = exports.NavigationNode = exports.NavigationGraph = void 0;
var NavigationGraph = /** @class */ (function () {
    function NavigationGraph(id, name) {
        this.id = id;
        this.name = name;
        this.nodes = [];
        this.edges = [];
        this.enabled = true;
    }
    NavigationGraph.prototype.addNode = function (node) {
        this.nodes.push(node);
    };
    NavigationGraph.prototype.removeNode = function (node) {
        var index = this.nodes.indexOf(node);
        if (index > -1) {
            this.nodes.splice(index, 1);
            this.edges = this.edges.filter(function (e) { return e.fromNode !== node && e.toNode !== node; });
        }
    };
    NavigationGraph.prototype.getNode = function (id) {
        return this.nodes.find(function (n) { return n.id === id; }) || null;
    };
    NavigationGraph.prototype.getNodes = function () {
        return __spreadArray([], this.nodes, true);
    };
    NavigationGraph.prototype.addEdge = function (edge) {
        this.edges.push(edge);
    };
    NavigationGraph.prototype.removeEdge = function (edge) {
        var index = this.edges.indexOf(edge);
        if (index > -1) {
            this.edges.splice(index, 1);
        }
    };
    NavigationGraph.prototype.getEdges = function () {
        return __spreadArray([], this.edges, true);
    };
    NavigationGraph.prototype.getNeighbors = function (node) {
        var neighbors = [];
        for (var _i = 0, _a = this.edges; _i < _a.length; _i++) {
            var edge = _a[_i];
            if (edge.fromNode === node) {
                neighbors.push(edge.toNode);
            }
        }
        return neighbors;
    };
    NavigationGraph.prototype.getEdge = function (fromNode, toNode) {
        return this.edges.find(function (e) { return e.fromNode === fromNode && e.toNode === toNode; }) || null;
    };
    NavigationGraph.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    NavigationGraph.prototype.isEnabled = function () {
        return this.enabled;
    };
    NavigationGraph.prototype.clone = function () {
        var clone = new NavigationGraph(this.id, this.name);
        clone.nodes = this.nodes.map(function (n) { return n.clone(); });
        clone.edges = this.edges.map(function (e) { return e.clone(); });
        clone.enabled = this.enabled;
        return clone;
    };
    return NavigationGraph;
}());
exports.NavigationGraph = NavigationGraph;
var NavigationNode = /** @class */ (function () {
    function NavigationNode(id, position) {
        this.id = id;
        this.position = position;
        this.enabled = true;
    }
    NavigationNode.prototype.setPosition = function (position) {
        this.position = position;
    };
    NavigationNode.prototype.getPosition = function () {
        return __assign({}, this.position);
    };
    NavigationNode.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    NavigationNode.prototype.isEnabled = function () {
        return this.enabled;
    };
    NavigationNode.prototype.clone = function () {
        var clone = new NavigationNode(this.id, __assign({}, this.position));
        clone.enabled = this.enabled;
        return clone;
    };
    return NavigationNode;
}());
exports.NavigationNode = NavigationNode;
var NavigationEdge = /** @class */ (function () {
    function NavigationEdge(id, fromNode, toNode, cost, bidirectional) {
        if (cost === void 0) { cost = 1; }
        if (bidirectional === void 0) { bidirectional = true; }
        this.id = id;
        this.fromNode = fromNode;
        this.toNode = toNode;
        this.cost = cost;
        this.bidirectional = bidirectional;
        this.enabled = true;
    }
    NavigationEdge.prototype.setCost = function (cost) {
        this.cost = Math.max(0, cost);
    };
    NavigationEdge.prototype.getCost = function () {
        return this.cost;
    };
    NavigationEdge.prototype.setBidirectional = function (bidirectional) {
        this.bidirectional = bidirectional;
    };
    NavigationEdge.prototype.isBidirectional = function () {
        return this.bidirectional;
    };
    NavigationEdge.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    NavigationEdge.prototype.isEnabled = function () {
        return this.enabled;
    };
    NavigationEdge.prototype.clone = function () {
        var clone = new NavigationEdge(this.id, this.fromNode, this.toNode, this.cost, this.bidirectional);
        clone.enabled = this.enabled;
        return clone;
    };
    return NavigationEdge;
}());
exports.NavigationEdge = NavigationEdge;
