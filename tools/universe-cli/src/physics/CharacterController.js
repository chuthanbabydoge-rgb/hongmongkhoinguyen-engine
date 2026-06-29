"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CharacterControllerUtils = exports.CharacterControllerBuilder = void 0;
var Physics_js_1 = require("./Physics.js");
var CharacterControllerBuilder = /** @class */ (function () {
    function CharacterControllerBuilder() {
        this.controller = {
            position: [0, 0, 0],
            velocity: [0, 0, 0],
            height: 2.0,
            radius: 0.5,
            stepOffset: 0.3,
            slopeLimit: 45,
            isGrounded: false,
            moveDirection: [0, 0, 0],
            jumpSpeed: 8.0,
            gravity: -9.81
        };
    }
    CharacterControllerBuilder.prototype.setPosition = function (position) {
        this.controller.position = position;
        return this;
    };
    CharacterControllerBuilder.prototype.setHeight = function (height) {
        this.controller.height = height;
        return this;
    };
    CharacterControllerBuilder.prototype.setRadius = function (radius) {
        this.controller.radius = radius;
        return this;
    };
    CharacterControllerBuilder.prototype.setStepOffset = function (stepOffset) {
        this.controller.stepOffset = stepOffset;
        return this;
    };
    CharacterControllerBuilder.prototype.setSlopeLimit = function (slopeLimit) {
        this.controller.slopeLimit = slopeLimit;
        return this;
    };
    CharacterControllerBuilder.prototype.setJumpSpeed = function (jumpSpeed) {
        this.controller.jumpSpeed = jumpSpeed;
        return this;
    };
    CharacterControllerBuilder.prototype.setGravity = function (gravity) {
        this.controller.gravity = gravity;
        return this;
    };
    CharacterControllerBuilder.prototype.build = function () {
        return {
            id: (0, Physics_js_1.createPhysicsId)(),
            position: this.controller.position,
            velocity: this.controller.velocity,
            height: this.controller.height,
            radius: this.controller.radius,
            stepOffset: this.controller.stepOffset,
            slopeLimit: this.controller.slopeLimit,
            isGrounded: this.controller.isGrounded,
            moveDirection: this.controller.moveDirection,
            jumpSpeed: this.controller.jumpSpeed,
            gravity: this.controller.gravity
        };
    };
    return CharacterControllerBuilder;
}());
exports.CharacterControllerBuilder = CharacterControllerBuilder;
var CharacterControllerUtils = /** @class */ (function () {
    function CharacterControllerUtils() {
    }
    CharacterControllerUtils.move = function (controller, direction, speed, dt) {
        controller.moveDirection = direction;
        controller.velocity[0] = direction[0] * speed;
        controller.velocity[2] = direction[2] * speed;
    };
    CharacterControllerUtils.simpleMove = function (controller, direction, speed) {
        controller.moveDirection = direction;
        controller.velocity[0] = direction[0] * speed;
        controller.velocity[2] = direction[2] * speed;
    };
    CharacterControllerUtils.jump = function (controller) {
        if (controller.isGrounded) {
            controller.velocity[1] = controller.jumpSpeed;
            controller.isGrounded = false;
        }
    };
    CharacterControllerUtils.checkGround = function (controller) {
        // Simplified ground check
        return controller.isGrounded;
    };
    CharacterControllerUtils.update = function (controller, dt) {
        // Apply gravity
        if (!controller.isGrounded) {
            controller.velocity[1] += controller.gravity * dt;
        }
        // Update position
        controller.position[0] += controller.velocity[0] * dt;
        controller.position[1] += controller.velocity[1] * dt;
        controller.position[2] += controller.velocity[2] * dt;
        // Ground check
        if (controller.position[1] <= 0) {
            controller.position[1] = 0;
            controller.velocity[1] = 0;
            controller.isGrounded = true;
        }
    };
    return CharacterControllerUtils;
}());
exports.CharacterControllerUtils = CharacterControllerUtils;
