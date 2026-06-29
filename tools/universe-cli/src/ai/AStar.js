"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.AStar = void 0;
var Pathfinder_js_1 = require("./Pathfinder.js");
var AStar = /** @class */ (function (_super) {
    __extends(AStar, _super);
    function AStar(graph, heuristicWeight) {
        if (heuristicWeight === void 0) { heuristicWeight = 1; }
        var _this = _super.call(this, graph) || this;
        _this.heuristicWeight = heuristicWeight;
        return _this;
    }
    AStar.prototype.setHeuristicWeight = function (weight) {
        this.heuristicWeight = Math.max(0, weight);
    };
    AStar.prototype.getHeuristicWeight = function () {
        return this.heuristicWeight;
    };
    AStar.prototype.findPathBetweenNodes = function (start, end) {
        var openSet = [];
        var closedSet = new Set();
        var cameFrom = new Map();
        var startNode = new AStarNode(start, 0, this.heuristic(start, end));
        openSet.push(startNode);
        while (openSet.length > 0) {
            openSet.sort(function (a, b) { return a.f - b.f; });
            var current = openSet.shift();
            if (current.node === end) {
                return this.reconstructPath(cameFrom, current.node);
            }
            closedSet.add(current.node.id);
            var _loop_1 = function (neighbor) {
                if (closedSet.has(neighbor.id) || !neighbor.isEnabled()) {
                    return "continue";
                }
                var edge = this_1.graph.getEdge(current.node, neighbor);
                var edgeCost = edge ? edge.getCost() : 1;
                var tentativeG = current.g + edgeCost;
                var existingNode = openSet.find(function (n) { return n.node === neighbor; });
                if (!existingNode || tentativeG < existingNode.g) {
                    cameFrom.set(neighbor.id, current.node);
                    var h = this_1.heuristic(neighbor, end);
                    var newNode = new AStarNode(neighbor, tentativeG, tentativeG + h);
                    if (existingNode) {
                        existingNode.g = tentativeG;
                        existingNode.f = newNode.f;
                    }
                    else {
                        openSet.push(newNode);
                    }
                }
            };
            var this_1 = this;
            for (var _i = 0, _a = this.graph.getNeighbors(current.node); _i < _a.length; _i++) {
                var neighbor = _a[_i];
                _loop_1(neighbor);
            }
        }
        return [];
    };
    AStar.prototype.heuristic = function (node, end) {
        var distance = this.calculateDistance(node.getPosition(), end.getPosition());
        return distance * this.heuristicWeight;
    };
    AStar.prototype.reconstructPath = function (cameFrom, current) {
        var path = [current.getPosition()];
        var currentId = current.id;
        while (cameFrom.has(currentId)) {
            var node = cameFrom.get(currentId);
            path.unshift(node.getPosition());
            currentId = node.id;
        }
        return path;
    };
    return AStar;
}(Pathfinder_js_1.Pathfinder));
exports.AStar = AStar;
var AStarNode = /** @class */ (function () {
    function AStarNode(node, g, f) {
        this.node = node;
        this.g = g;
        this.f = f;
    }
    return AStarNode;
}());
