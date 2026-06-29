"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForceGenerator = exports.ForceType = void 0;
var ForceType;
(function (ForceType) {
    ForceType["Gravity"] = "gravity";
    ForceType["Wind"] = "wind";
    ForceType["Explosion"] = "explosion";
    ForceType["Buoyancy"] = "buoyancy";
    ForceType["Spring"] = "spring";
    ForceType["Custom"] = "custom";
})(ForceType || (exports.ForceType = ForceType = {}));
var ForceGenerator = /** @class */ (function () {
    function ForceGenerator() {
        this.forces = new Map();
    }
    ForceGenerator.prototype.addForce = function (bodyId, force) {
        this.forces.set(bodyId, force);
    };
    ForceGenerator.prototype.removeForce = function (bodyId) {
        return this.forces.delete(bodyId);
    };
    ForceGenerator.prototype.applyGravity = function (bodies, gravity) {
        for (var _i = 0, _a = bodies.values(); _i < _a.length; _i++) {
            var body = _a[_i];
            if (body.type !== "static") {
                var force = {
                    type: ForceType.Gravity,
                    value: [
                        gravity[0] * body.mass * body.gravityScale,
                        gravity[1] * body.mass * body.gravityScale,
                        gravity[2] * body.mass * body.gravityScale
                    ]
                };
                this.addForce(body.id, force);
            }
        }
    };
    ForceGenerator.prototype.applyCustomForces = function (bodies) {
        for (var _i = 0, _a = this.forces.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], bodyId = _b[0], force = _b[1];
            var body = bodies.get(bodyId);
            if (body && force.type !== ForceType.Gravity) {
                body.force[0] += force.value[0];
                body.force[1] += force.value[1];
                body.force[2] += force.value[2];
            }
        }
    };
    ForceGenerator.prototype.applyWind = function (bodies, wind) {
        for (var _i = 0, _a = bodies.values(); _i < _a.length; _i++) {
            var body = _a[_i];
            if (body.type !== "static") {
                var force = {
                    type: ForceType.Wind,
                    value: wind
                };
                this.addForce(body.id, force);
            }
        }
    };
    ForceGenerator.prototype.applyExplosion = function (center, force, radius) {
        // Apply explosion force to bodies within radius
    };
    ForceGenerator.prototype.applyBuoyancy = function (bodies, waterLevel, density) {
        for (var _i = 0, _a = bodies.values(); _i < _a.length; _i++) {
            var body = _a[_i];
            if (body.type !== "static") {
                var force = {
                    type: ForceType.Buoyancy,
                    value: [0, density * 9.81, 0]
                };
                this.addForce(body.id, force);
            }
        }
    };
    ForceGenerator.prototype.applySpring = function (bodyId, anchor, stiffness, damping) {
        var force = {
            type: ForceType.Spring,
            value: [0, 0, 0],
            position: anchor
        };
        this.addForce(bodyId, force);
    };
    ForceGenerator.prototype.clear = function () {
        this.forces.clear();
    };
    return ForceGenerator;
}());
exports.ForceGenerator = ForceGenerator;
