"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsContextBuilder = void 0;
var PhysicsContextBuilder = /** @class */ (function () {
    function PhysicsContextBuilder() {
        this.context = {};
    }
    PhysicsContextBuilder.prototype.setWorldId = function (worldId) {
        this.context.worldId = worldId;
        return this;
    };
    PhysicsContextBuilder.prototype.setDeltaTime = function (deltaTime) {
        this.context.deltaTime = deltaTime;
        return this;
    };
    PhysicsContextBuilder.prototype.setFixedDeltaTime = function (fixedDeltaTime) {
        this.context.fixedDeltaTime = fixedDeltaTime;
        return this;
    };
    PhysicsContextBuilder.prototype.setMaxSubsteps = function (maxSubsteps) {
        this.context.maxSubsteps = maxSubsteps;
        return this;
    };
    PhysicsContextBuilder.prototype.setGravity = function (gravity) {
        this.context.gravity = gravity;
        return this;
    };
    PhysicsContextBuilder.prototype.build = function () {
        return {
            worldId: this.context.worldId || "default",
            deltaTime: this.context.deltaTime || 0.016,
            fixedDeltaTime: this.context.fixedDeltaTime || 0.02,
            maxSubsteps: this.context.maxSubsteps || 4,
            gravity: this.context.gravity || [0, -9.81, 0]
        };
    };
    return PhysicsContextBuilder;
}());
exports.PhysicsContextBuilder = PhysicsContextBuilder;
