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
exports.Wander = void 0;
var SteeringBehavior_js_1 = require("./SteeringBehavior.js");
var Wander = /** @class */ (function (_super) {
    __extends(Wander, _super);
    function Wander(owner, wanderRadius, wanderDistance, wanderJitter, weight) {
        if (wanderRadius === void 0) { wanderRadius = 2; }
        if (wanderDistance === void 0) { wanderDistance = 5; }
        if (wanderJitter === void 0) { wanderJitter = 0.5; }
        if (weight === void 0) { weight = 1; }
        var _this = _super.call(this, owner, weight) || this;
        _this.wanderRadius = wanderRadius;
        _this.wanderDistance = wanderDistance;
        _this.wanderJitter = wanderJitter;
        _this.currentAngle = Math.random() * Math.PI * 2;
        return _this;
    }
    Wander.prototype.calculate = function () {
        this.currentAngle += (Math.random() - 0.5) * this.wanderJitter;
        var circleCenter = {
            x: Math.cos(this.currentAngle) * this.wanderRadius,
            y: 0,
            z: Math.sin(this.currentAngle) * this.wanderRadius
        };
        var displacement = {
            x: Math.cos(this.currentAngle) * this.wanderRadius,
            y: 0,
            z: Math.sin(this.currentAngle) * this.wanderRadius
        };
        var wanderForce = {
            x: circleCenter.x + displacement.x,
            y: circleCenter.y + displacement.y,
            z: circleCenter.z + displacement.z
        };
        var velocity = this.owner.getVelocity();
        var speed = Math.sqrt(velocity.x * velocity.x + velocity.y * velocity.y + velocity.z * velocity.z);
        var normalizedVelocity = { x: 0, y: 0, z: 1 };
        if (speed > 0) {
            normalizedVelocity = {
                x: velocity.x / speed,
                y: velocity.y / speed,
                z: velocity.z / speed
            };
        }
        var target = {
            x: normalizedVelocity.x * this.wanderDistance + wanderForce.x,
            y: normalizedVelocity.y * this.wanderDistance + wanderForce.y,
            z: normalizedVelocity.z * this.wanderDistance + wanderForce.z
        };
        var length = Math.sqrt(target.x * target.x + target.y * target.y + target.z * target.z);
        if (length > 0) {
            target.x = (target.x / length) * this.owner.speed;
            target.y = (target.y / length) * this.owner.speed;
            target.z = (target.z / length) * this.owner.speed;
        }
        return {
            x: target.x - velocity.x,
            y: target.y - velocity.y,
            z: target.z - velocity.z
        };
    };
    Wander.prototype.setWanderRadius = function (radius) {
        this.wanderRadius = Math.max(0, radius);
    };
    Wander.prototype.getWanderRadius = function () {
        return this.wanderRadius;
    };
    Wander.prototype.setWanderDistance = function (distance) {
        this.wanderDistance = Math.max(0, distance);
    };
    Wander.prototype.getWanderDistance = function () {
        return this.wanderDistance;
    };
    Wander.prototype.setWanderJitter = function (jitter) {
        this.wanderJitter = Math.max(0, jitter);
    };
    Wander.prototype.getWanderJitter = function () {
        return this.wanderJitter;
    };
    return Wander;
}(SteeringBehavior_js_1.SteeringBehavior));
exports.Wander = Wander;
