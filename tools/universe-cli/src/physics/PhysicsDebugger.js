"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsDebugger = exports.DebugMode = void 0;
var DebugMode;
(function (DebugMode) {
    DebugMode["None"] = "none";
    DebugMode["Wireframe"] = "wireframe";
    DebugMode["AABB"] = "aabb";
    DebugMode["Collider"] = "collider";
    DebugMode["Contact"] = "contact";
    DebugMode["Constraint"] = "constraint";
    DebugMode["Velocity"] = "velocity";
    DebugMode["CenterOfMass"] = "centerOfMass";
    DebugMode["Sleeping"] = "sleeping";
})(DebugMode || (exports.DebugMode = DebugMode = {}));
var PhysicsDebugger = /** @class */ (function () {
    function PhysicsDebugger() {
        this.enabled = false;
        this.modes = new Set();
    }
    PhysicsDebugger.prototype.enable = function () {
        this.enabled = true;
    };
    PhysicsDebugger.prototype.disable = function () {
        this.enabled = false;
    };
    PhysicsDebugger.prototype.isEnabled = function () {
        return this.enabled;
    };
    PhysicsDebugger.prototype.setMode = function (mode, enabled) {
        if (enabled) {
            this.modes.add(mode);
        }
        else {
            this.modes.delete(mode);
        }
    };
    PhysicsDebugger.prototype.hasMode = function (mode) {
        return this.modes.has(mode);
    };
    PhysicsDebugger.prototype.getModes = function () {
        return Array.from(this.modes);
    };
    PhysicsDebugger.prototype.clearModes = function () {
        this.modes.clear();
    };
    PhysicsDebugger.prototype.drawWireframe = function () {
        if (this.enabled && this.modes.has(DebugMode.Wireframe)) {
            // Draw wireframe
        }
    };
    PhysicsDebugger.prototype.drawAABB = function () {
        if (this.enabled && this.modes.has(DebugMode.AABB)) {
            // Draw AABB
        }
    };
    PhysicsDebugger.prototype.drawCollider = function () {
        if (this.enabled && this.modes.has(DebugMode.Collider)) {
            // Draw collider
        }
    };
    PhysicsDebugger.prototype.drawContact = function () {
        if (this.enabled && this.modes.has(DebugMode.Contact)) {
            // Draw contact points
        }
    };
    PhysicsDebugger.prototype.drawConstraint = function () {
        if (this.enabled && this.modes.has(DebugMode.Constraint)) {
            // Draw constraints
        }
    };
    PhysicsDebugger.prototype.drawVelocity = function () {
        if (this.enabled && this.modes.has(DebugMode.Velocity)) {
            // Draw velocity vectors
        }
    };
    PhysicsDebugger.prototype.drawCenterOfMass = function () {
        if (this.enabled && this.modes.has(DebugMode.CenterOfMass)) {
            // Draw center of mass
        }
    };
    PhysicsDebugger.prototype.drawSleeping = function () {
        if (this.enabled && this.modes.has(DebugMode.Sleeping)) {
            // Draw sleeping state
        }
    };
    PhysicsDebugger.prototype.render = function () {
        if (!this.enabled)
            return;
        for (var _i = 0, _a = this.modes; _i < _a.length; _i++) {
            var mode = _a[_i];
            switch (mode) {
                case DebugMode.Wireframe:
                    this.drawWireframe();
                    break;
                case DebugMode.AABB:
                    this.drawAABB();
                    break;
                case DebugMode.Collider:
                    this.drawCollider();
                    break;
                case DebugMode.Contact:
                    this.drawContact();
                    break;
                case DebugMode.Constraint:
                    this.drawConstraint();
                    break;
                case DebugMode.Velocity:
                    this.drawVelocity();
                    break;
                case DebugMode.CenterOfMass:
                    this.drawCenterOfMass();
                    break;
                case DebugMode.Sleeping:
                    this.drawSleeping();
                    break;
            }
        }
    };
    return PhysicsDebugger;
}());
exports.PhysicsDebugger = PhysicsDebugger;
