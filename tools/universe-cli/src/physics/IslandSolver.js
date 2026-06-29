"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IslandSolver = exports.Island = void 0;
var Island = /** @class */ (function () {
    function Island() {
        this.bodies = new Set();
        this.manifolds = new Set();
        this.constraints = new Set();
    }
    return Island;
}());
exports.Island = Island;
var IslandSolver = /** @class */ (function () {
    function IslandSolver() {
        this.islands = new Map();
    }
    IslandSolver.prototype.buildIslands = function (bodies, manifolds, constraints) {
        // Build islands based on connectivity
        var visited = new Set();
        var islandId = 0;
        for (var _i = 0, bodies_1 = bodies; _i < bodies_1.length; _i++) {
            var body = bodies_1[_i];
            if (visited.has(body.id))
                continue;
            var island = new Island();
            this.buildIslandDFS(body, island, bodies, manifolds, constraints, visited);
            this.islands.set("island_".concat(islandId++), island);
        }
    };
    IslandSolver.prototype.buildIslandDFS = function (body, island, bodies, manifolds, constraints, visited) {
        visited.add(body.id);
        island.bodies.add(body);
        // Find connected bodies through contacts
        for (var _i = 0, manifolds_1 = manifolds; _i < manifolds_1.length; _i++) {
            var manifold = manifolds_1[_i];
            // Add connected bodies
        }
        // Find connected bodies through constraints
        for (var _a = 0, constraints_1 = constraints; _a < constraints_1.length; _a++) {
            var constraint = constraints_1[_a];
            if (constraint.bodyA === body.id || constraint.bodyB === body.id) {
                island.constraints.add(constraint);
            }
        }
    };
    IslandSolver.prototype.solveIslands = function (dt) {
        for (var _i = 0, _a = this.islands.values(); _i < _a.length; _i++) {
            var island = _a[_i];
            this.solveIsland(island, dt);
        }
    };
    IslandSolver.prototype.solveIsland = function (island, dt) {
        // Solve island independently
    };
    IslandSolver.prototype.getIslands = function () {
        return Array.from(this.islands.values());
    };
    IslandSolver.prototype.clear = function () {
        this.islands.clear();
    };
    return IslandSolver;
}());
exports.IslandSolver = IslandSolver;
