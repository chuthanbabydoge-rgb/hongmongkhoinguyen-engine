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
exports.Dijkstra = void 0;
var Pathfinder_js_1 = require("./Pathfinder.js");
var Dijkstra = /** @class */ (function (_super) {
    __extends(Dijkstra, _super);
    function Dijkstra() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Dijkstra.prototype.findPathBetweenNodes = function (start, end) {
        var distances = new Map();
        var previous = new Map();
        var unvisited = new Set();
        for (var _i = 0, _a = this.graph.getNodes(); _i < _a.length; _i++) {
            var node = _a[_i];
            if (node.isEnabled()) {
                distances.set(node.id, Infinity);
                unvisited.add(node);
            }
        }
        distances.set(start.id, 0);
        while (unvisited.size > 0) {
            var current = null;
            var minDistance = Infinity;
            for (var _b = 0, unvisited_1 = unvisited; _b < unvisited_1.length; _b++) {
                var node = unvisited_1[_b];
                var dist = distances.get(node.id) || Infinity;
                if (dist < minDistance) {
                    minDistance = dist;
                    current = node;
                }
            }
            if (!current || minDistance === Infinity) {
                break;
            }
            if (current === end) {
                break;
            }
            unvisited.delete(current);
            for (var _c = 0, _d = this.graph.getNeighbors(current); _c < _d.length; _c++) {
                var neighbor = _d[_c];
                if (!unvisited.has(neighbor)) {
                    continue;
                }
                var edge = this.graph.getEdge(current, neighbor);
                var edgeCost = edge ? edge.getCost() : 1;
                var alt = (distances.get(current.id) || 0) + edgeCost;
                if (alt < (distances.get(neighbor.id) || Infinity)) {
                    distances.set(neighbor.id, alt);
                    previous.set(neighbor.id, current);
                }
            }
        }
        return this.reconstructPath(previous, end);
    };
    Dijkstra.prototype.reconstructPath = function (previous, end) {
        var path = [end.getPosition()];
        var current = end;
        while (current && previous.has(current.id)) {
            current = previous.get(current.id);
            path.unshift(current.getPosition());
        }
        return path.length > 1 ? path : [];
    };
    return Dijkstra;
}(Pathfinder_js_1.Pathfinder));
exports.Dijkstra = Dijkstra;
