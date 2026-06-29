"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RigidbodyUtils = exports.RigidbodyBuilder = exports.RigidbodyType = void 0;
var Physics_js_1 = require("./Physics.js");
var RigidbodyType;
(function (RigidbodyType) {
    RigidbodyType["Dynamic"] = "dynamic";
    RigidbodyType["Static"] = "static";
    RigidbodyType["Kinematic"] = "kinematic";
})(RigidbodyType || (exports.RigidbodyType = RigidbodyType = {}));
var RigidbodyBuilder = /** @class */ (function () {
    function RigidbodyBuilder() {
        this.body = {
            type: RigidbodyType.Dynamic,
            mass: 1.0,
            velocity: [0, 0, 0],
            angularVelocity: [0, 0, 0],
            force: [0, 0, 0],
            torque: [0, 0, 0],
            drag: 0.0,
            angularDrag: 0.05,
            centerOfMass: [0, 0, 0],
            gravityScale: 1.0,
            freezePosition: [false, false, false],
            freezeRotation: [false, false, false],
            sleeping: false,
            awake: true,
            sleepThreshold: 0.005
        };
    }
    RigidbodyBuilder.prototype.setType = function (type) {
        this.body.type = type;
        return this;
    };
    RigidbodyBuilder.prototype.setMass = function (mass) {
        this.body.mass = mass;
        return this;
    };
    RigidbodyBuilder.prototype.setVelocity = function (velocity) {
        this.body.velocity = velocity;
        return this;
    };
    RigidbodyBuilder.prototype.setAngularVelocity = function (angularVelocity) {
        this.body.angularVelocity = angularVelocity;
        return this;
    };
    RigidbodyBuilder.prototype.setDrag = function (drag) {
        this.body.drag = drag;
        return this;
    };
    RigidbodyBuilder.prototype.setAngularDrag = function (angularDrag) {
        this.body.angularDrag = angularDrag;
        return this;
    };
    RigidbodyBuilder.prototype.setCenterOfMass = function (centerOfMass) {
        this.body.centerOfMass = centerOfMass;
        return this;
    };
    RigidbodyBuilder.prototype.setGravityScale = function (gravityScale) {
        this.body.gravityScale = gravityScale;
        return this;
    };
    RigidbodyBuilder.prototype.freezePosition = function (x, y, z) {
        this.body.freezePosition = [x, y, z];
        return this;
    };
    RigidbodyBuilder.prototype.freezeRotation = function (x, y, z) {
        this.body.freezeRotation = [x, y, z];
        return this;
    };
    RigidbodyBuilder.prototype.setSleepThreshold = function (sleepThreshold) {
        this.body.sleepThreshold = sleepThreshold;
        return this;
    };
    RigidbodyBuilder.prototype.build = function () {
        return {
            id: (0, Physics_js_1.createPhysicsId)(),
            type: this.body.type,
            mass: this.body.mass,
            velocity: this.body.velocity,
            angularVelocity: this.body.angularVelocity,
            force: this.body.force,
            torque: this.body.torque,
            drag: this.body.drag,
            angularDrag: this.body.angularDrag,
            centerOfMass: this.body.centerOfMass,
            gravityScale: this.body.gravityScale,
            freezePosition: this.body.freezePosition,
            freezeRotation: this.body.freezeRotation,
            sleeping: this.body.sleeping,
            awake: this.body.awake,
            sleepThreshold: this.body.sleepThreshold
        };
    };
    return RigidbodyBuilder;
}());
exports.RigidbodyBuilder = RigidbodyBuilder;
var RigidbodyUtils = /** @class */ (function () {
    function RigidbodyUtils() {
    }
    RigidbodyUtils.addForce = function (body, force) {
        body.force[0] += force[0];
        body.force[1] += force[1];
        body.force[2] += force[2];
        body.awake = true;
    };
    RigidbodyUtils.addTorque = function (body, torque) {
        body.torque[0] += torque[0];
        body.torque[1] += torque[1];
        body.torque[2] += torque[2];
        body.awake = true;
    };
    RigidbodyUtils.move = function (body, position) {
        // Move body to position (teleport)
        body.awake = true;
    };
    RigidbodyUtils.teleport = function (body, position) {
        // Teleport body to position
        body.awake = true;
    };
    RigidbodyUtils.sleep = function (body) {
        body.sleeping = true;
        body.awake = false;
        body.velocity = [0, 0, 0];
        body.angularVelocity = [0, 0, 0];
    };
    RigidbodyUtils.wakeUp = function (body) {
        body.sleeping = false;
        body.awake = true;
    };
    RigidbodyUtils.isStatic = function (body) {
        return body.type === RigidbodyType.Static;
    };
    RigidbodyUtils.isDynamic = function (body) {
        return body.type === RigidbodyType.Dynamic;
    };
    RigidbodyUtils.isKinematic = function (body) {
        return body.type === RigidbodyType.Kinematic;
    };
    RigidbodyUtils.isAwake = function (body) {
        return body.awake;
    };
    RigidbodyUtils.isSleeping = function (body) {
        return body.sleeping;
    };
    RigidbodyUtils.canSleep = function (body) {
        var speed = Math.sqrt(Math.pow(body.velocity[0], 2) + Math.pow(body.velocity[1], 2) + Math.pow(body.velocity[2], 2));
        var angularSpeed = Math.sqrt(Math.pow(body.angularVelocity[0], 2) + Math.pow(body.angularVelocity[1], 2) + Math.pow(body.angularVelocity[2], 2));
        return speed < body.sleepThreshold && angularSpeed < body.sleepThreshold;
    };
    RigidbodyUtils.integrateVelocity = function (body, dt) {
        if (body.type === RigidbodyType.Static)
            return;
        // Apply drag
        body.velocity[0] *= (1 - body.drag * dt);
        body.velocity[1] *= (1 - body.drag * dt);
        body.velocity[2] *= (1 - body.drag * dt);
        body.angularVelocity[0] *= (1 - body.angularDrag * dt);
        body.angularVelocity[1] *= (1 - body.angularDrag * dt);
        body.angularVelocity[2] *= (1 - body.angularDrag * dt);
        // Apply force
        if (body.type === RigidbodyType.Dynamic) {
            var invMass = 1 / body.mass;
            body.velocity[0] += body.force[0] * invMass * dt;
            body.velocity[1] += body.force[1] * invMass * dt;
            body.velocity[2] += body.force[2] * invMass * dt;
        }
        // Reset force
        body.force = [0, 0, 0];
        body.torque = [0, 0, 0];
    };
    RigidbodyUtils.integratePosition = function (body, dt) {
        if (body.type === RigidbodyType.Static)
            return;
        // Apply freeze constraints
        if (!body.freezePosition[0]) {
            // body.position[0] += body.velocity[0] * dt;
        }
        if (!body.freezePosition[1]) {
            // body.position[1] += body.velocity[1] * dt;
        }
        if (!body.freezePosition[2]) {
            // body.position[2] += body.velocity[2] * dt;
        }
    };
    return RigidbodyUtils;
}());
exports.RigidbodyUtils = RigidbodyUtils;
