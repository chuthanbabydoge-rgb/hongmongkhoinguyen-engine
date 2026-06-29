"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SteeringBehavior = void 0;
var SteeringBehavior = /** @class */ (function () {
    function SteeringBehavior(owner, weight) {
        if (weight === void 0) { weight = 1; }
        this.owner = owner;
        this.enabled = true;
        this.weight = weight;
    }
    SteeringBehavior.prototype.apply = function () {
        if (!this.enabled) {
            return;
        }
        var force = this.calculate();
        var weightedForce = {
            x: force.x * this.weight,
            y: force.y * this.weight,
            z: force.z * this.weight
        };
        this.applyForce(weightedForce);
    };
    SteeringBehavior.prototype.applyForce = function (force) {
        var velocity = this.owner.getVelocity();
        var newVelocity = {
            x: velocity.x + force.x,
            y: velocity.y + force.y,
            z: velocity.z + force.z
        };
        this.owner.setVelocity(newVelocity.x, newVelocity.y, newVelocity.z);
    };
    SteeringBehavior.prototype.setWeight = function (weight) {
        this.weight = Math.max(0, weight);
    };
    SteeringBehavior.prototype.getWeight = function () {
        return this.weight;
    };
    SteeringBehavior.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    SteeringBehavior.prototype.isEnabled = function () {
        return this.enabled;
    };
    return SteeringBehavior;
}());
exports.SteeringBehavior = SteeringBehavior;
