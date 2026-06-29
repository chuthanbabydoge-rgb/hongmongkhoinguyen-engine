"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrowdAgent = void 0;
var CrowdAgent = /** @class */ (function () {
    function CrowdAgent(id, owner, maxSpeed, maxForce, radius) {
        if (maxSpeed === void 0) { maxSpeed = 5; }
        if (maxForce === void 0) { maxForce = 10; }
        if (radius === void 0) { radius = 1; }
        this.id = id;
        this.owner = owner;
        this.maxSpeed = maxSpeed;
        this.maxForce = maxForce;
        this.radius = radius;
        this.enabled = true;
    }
    CrowdAgent.prototype.getPosition = function () {
        return this.owner.getPosition();
    };
    CrowdAgent.prototype.getVelocity = function () {
        return this.owner.getVelocity();
    };
    CrowdAgent.prototype.applyCrowdForce = function (separation, cohesion, alignment) {
        if (!this.enabled) {
            return;
        }
        var totalForce = {
            x: separation.x + cohesion.x + alignment.x,
            y: separation.y + cohesion.y + alignment.y,
            z: separation.z + cohesion.z + alignment.z
        };
        var length = Math.sqrt(totalForce.x * totalForce.x + totalForce.y * totalForce.y + totalForce.z * totalForce.z);
        if (length > this.maxForce) {
            totalForce.x = (totalForce.x / length) * this.maxForce;
            totalForce.y = (totalForce.y / length) * this.maxForce;
            totalForce.z = (totalForce.z / length) * this.maxForce;
        }
        this.applyForce(totalForce);
    };
    CrowdAgent.prototype.applyForce = function (force) {
        var velocity = this.owner.getVelocity();
        var newVelocity = {
            x: velocity.x + force.x,
            y: velocity.y + force.y,
            z: velocity.z + force.z
        };
        var speed = Math.sqrt(newVelocity.x * newVelocity.x + newVelocity.y * newVelocity.y + newVelocity.z * newVelocity.z);
        if (speed > this.maxSpeed) {
            newVelocity.x = (newVelocity.x / speed) * this.maxSpeed;
            newVelocity.y = (newVelocity.y / speed) * this.maxSpeed;
            newVelocity.z = (newVelocity.z / speed) * this.maxSpeed;
        }
        this.owner.setVelocity(newVelocity.x, newVelocity.y, newVelocity.z);
    };
    CrowdAgent.prototype.update = function (deltaTime) {
        if (!this.enabled) {
            return;
        }
        var position = this.owner.getPosition();
        var velocity = this.owner.getVelocity();
        var newPosition = {
            x: position.x + velocity.x * deltaTime,
            y: position.y + velocity.y * deltaTime,
            z: position.z + velocity.z * deltaTime
        };
        this.owner.setPosition(newPosition.x, newPosition.y, newPosition.z);
    };
    CrowdAgent.prototype.setMaxSpeed = function (speed) {
        this.maxSpeed = Math.max(0, speed);
    };
    CrowdAgent.prototype.getMaxSpeed = function () {
        return this.maxSpeed;
    };
    CrowdAgent.prototype.setMaxForce = function (force) {
        this.maxForce = Math.max(0, force);
    };
    CrowdAgent.prototype.getMaxForce = function () {
        return this.maxForce;
    };
    CrowdAgent.prototype.setRadius = function (radius) {
        this.radius = Math.max(0, radius);
    };
    CrowdAgent.prototype.getRadius = function () {
        return this.radius;
    };
    CrowdAgent.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    CrowdAgent.prototype.isEnabled = function () {
        return this.enabled;
    };
    CrowdAgent.prototype.clone = function () {
        var clone = new CrowdAgent(this.id, this.owner, this.maxSpeed, this.maxForce, this.radius);
        clone.enabled = this.enabled;
        return clone;
    };
    return CrowdAgent;
}());
exports.CrowdAgent = CrowdAgent;
