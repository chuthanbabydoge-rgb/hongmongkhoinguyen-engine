"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pathfinder = void 0;
var Pathfinder = /** @class */ (function () {
    function Pathfinder(graph) {
        this.graph = graph;
        this.enabled = true;
    }
    Pathfinder.prototype.setGraph = function (graph) {
        this.graph = graph;
    };
    Pathfinder.prototype.getGraph = function () {
        return this.graph;
    };
    Pathfinder.prototype.findPath = function (start, end) {
        if (!this.enabled) {
            return [];
        }
        var startNode = this.findNearestNode(start);
        var endNode = this.findNearestNode(end);
        if (!startNode || !endNode) {
            return [];
        }
        return this.findPathBetweenNodes(startNode, endNode);
    };
    Pathfinder.prototype.findNearestNode = function (position) {
        var nearestNode = null;
        var nearestDistance = Infinity;
        for (var _i = 0, _a = this.graph.getNodes(); _i < _a.length; _i++) {
            var node = _a[_i];
            if (!node.isEnabled()) {
                continue;
            }
            var distance = this.calculateDistance(position, node.getPosition());
            if (distance < nearestDistance) {
                nearestDistance = distance;
                nearestNode = node;
            }
        }
        return nearestNode;
    };
    Pathfinder.prototype.findPathBetweenNodes = function (start, end) {
        return [];
    };
    Pathfinder.prototype.calculateDistance = function (a, b) {
        var dx = a.x - b.x;
        var dy = a.y - b.y;
        var dz = a.z - b.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    };
    Pathfinder.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    Pathfinder.prototype.isEnabled = function () {
        return this.enabled;
    };
    return Pathfinder;
}());
exports.Pathfinder = Pathfinder;
