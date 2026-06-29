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
exports.AnimationGraph = void 0;
var AnimationGraph = /** @class */ (function () {
    function AnimationGraph() {
        this.nodes = new Map();
        this.layers = [];
        this.root = null;
        this.layers = [];
    }
    AnimationGraph.prototype.addNode = function (node) {
        this.nodes.set(node.id, node);
    };
    AnimationGraph.prototype.removeNode = function (id) {
        this.nodes.delete(id);
    };
    AnimationGraph.prototype.getNode = function (id) {
        return this.nodes.get(id);
    };
    AnimationGraph.prototype.getNodes = function () {
        return Array.from(this.nodes.values());
    };
    AnimationGraph.prototype.setRoot = function (node) {
        this.root = node;
        this.addNode(node);
    };
    AnimationGraph.prototype.getRoot = function () {
        return this.root;
    };
    AnimationGraph.prototype.addLayer = function (layer) {
        this.layers.push(layer);
    };
    AnimationGraph.prototype.removeLayer = function (index) {
        if (index >= 0 && index < this.layers.length) {
            this.layers.splice(index, 1);
        }
    };
    AnimationGraph.prototype.getLayers = function () {
        return __spreadArray([], this.layers, true);
    };
    AnimationGraph.prototype.getLayer = function (index) {
        return this.layers[index];
    };
    AnimationGraph.prototype.evaluate = function (deltaTime) {
        if (this.root) {
            this.root.evaluate(deltaTime);
        }
    };
    AnimationGraph.prototype.clone = function () {
        var _a;
        var clone = new AnimationGraph();
        for (var _i = 0, _b = this.nodes.values(); _i < _b.length; _i++) {
            var node = _b[_i];
            clone.addNode(node.clone());
        }
        clone.layers = this.layers.map(function (l) { return l.clone(); });
        clone.root = this.root ? ((_a = clone.getNode(this.root.id)) !== null && _a !== void 0 ? _a : null) : null;
        return clone;
    };
    return AnimationGraph;
}());
exports.AnimationGraph = AnimationGraph;
