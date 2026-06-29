"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsSolver = exports.SolverType = void 0;
var SolverType;
(function (SolverType) {
    SolverType["Impulse"] = "impulse";
    SolverType["Constraint"] = "constraint";
    SolverType["Sequential"] = "sequential";
    SolverType["Island"] = "island";
})(SolverType || (exports.SolverType = SolverType = {}));
var PhysicsSolver = /** @class */ (function () {
    function PhysicsSolver() {
        this.type = SolverType.Sequential;
        this.velocityIterations = 8;
        this.positionIterations = 4;
    }
    PhysicsSolver.prototype.solve = function (manifolds, constraints, dt) {
        // Solve constraints
        for (var _i = 0, _a = constraints.values(); _i < _a.length; _i++) {
            var constraint = _a[_i];
            if (constraint.enabled) {
                this.solveConstraint(constraint, dt);
            }
        }
        // Solve contacts
        for (var _b = 0, _c = manifolds.values(); _b < _c.length; _b++) {
            var manifold = _c[_b];
            this.solveContact(manifold, dt);
        }
    };
    PhysicsSolver.prototype.solveConstraint = function (constraint, dt) {
        // Simplified constraint solving
    };
    PhysicsSolver.prototype.solveContact = function (manifold, dt) {
        // Simplified contact solving
        for (var _i = 0, _a = manifold.contacts; _i < _a.length; _i++) {
            var contact = _a[_i];
            // Apply impulse to separate objects
        }
    };
    PhysicsSolver.prototype.setType = function (type) {
        this.type = type;
    };
    PhysicsSolver.prototype.getType = function () {
        return this.type;
    };
    PhysicsSolver.prototype.setVelocityIterations = function (iterations) {
        this.velocityIterations = iterations;
    };
    PhysicsSolver.prototype.setPositionIterations = function (iterations) {
        this.positionIterations = iterations;
    };
    PhysicsSolver.prototype.getVelocityIterations = function () {
        return this.velocityIterations;
    };
    PhysicsSolver.prototype.getPositionIterations = function () {
        return this.positionIterations;
    };
    return PhysicsSolver;
}());
exports.PhysicsSolver = PhysicsSolver;
