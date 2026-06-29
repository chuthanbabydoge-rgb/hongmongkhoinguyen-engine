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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ObstacleAvoidance = exports.Obstacle = void 0;
var SteeringBehavior_js_1 = require("./SteeringBehavior.js");
var Obstacle = /** @class */ (function () {
    function Obstacle(position, radius) {
        this.position = position;
        this.radius = radius;
    }
    return Obstacle;
}());
exports.Obstacle = Obstacle;
var ObstacleAvoidance = /** @class */ (function (_super) {
    __extends(ObstacleAvoidance, _super);
    function ObstacleAvoidance(owner, avoidanceDistance, lateralForce, brakingWeight, weight) {
        if (avoidanceDistance === void 0) { avoidanceDistance = 5; }
        if (lateralForce === void 0) { lateralForce = 10; }
        if (brakingWeight === void 0) { brakingWeight = 2; }
        if (weight === void 0) { weight = 1; }
        var _this = _super.call(this, owner, weight) || this;
        _this.obstacles = [];
        _this.avoidanceDistance = avoidanceDistance;
        _this.lateralForce = lateralForce;
        _this.brakingWeight = brakingWeight;
        return _this;
    }
    ObstacleAvoidance.prototype.addObstacle = function (obstacle) {
        this.obstacles.push(obstacle);
    };
    ObstacleAvoidance.prototype.removeObstacle = function (obstacle) {
        var index = this.obstacles.indexOf(obstacle);
        if (index > -1) {
            this.obstacles.splice(index, 1);
        }
    };
    ObstacleAvoidance.prototype.getObstacles = function () {
        return __spreadArray([], this.obstacles, true);
    };
    ObstacleAvoidance.prototype.calculate = function () {
        var position = this.owner.getPosition();
        var velocity = this.owner.getVelocity();
        var steeringForce = { x: 0, y: 0, z: 0 };
        var closestObstacle = null;
        var closestDistance = Infinity;
        for (var _i = 0, _a = this.obstacles; _i < _a.length; _i++) {
            var obstacle = _a[_i];
            var dx = obstacle.position.x - position.x;
            var dy = obstacle.position.y - position.y;
            var dz = obstacle.position.z - position.z;
            var distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (distance < this.avoidanceDistance + obstacle.radius && distance < closestDistance) {
                closestDistance = distance;
                closestObstacle = obstacle;
            }
        }
        if (!closestObstacle) {
            return steeringForce;
        }
        var direction = {
            x: closestObstacle.position.x - position.x,
            y: closestObstacle.position.y - position.y,
            z: closestObstacle.position.z - position.z
        };
        var length = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
        var normalized = {
            x: direction.x / length,
            y: direction.y / length,
            z: direction.z / length
        };
        var lateralDirection = {
            x: -normalized.z,
            y: 0,
            z: normalized.x
        };
        steeringForce.x = lateralDirection.x * this.lateralForce;
        steeringForce.y = lateralDirection.y * this.lateralForce;
        steeringForce.z = lateralDirection.z * this.lateralForce;
        var speed = Math.sqrt(velocity.x * velocity.x + velocity.y * velocity.y + velocity.z * velocity.z);
        if (speed > 0) {
            var braking = {
                x: -velocity.x / speed * this.brakingWeight,
                y: -velocity.y / speed * this.brakingWeight,
                z: -velocity.z / speed * this.brakingWeight
            };
            steeringForce.x += braking.x;
            steeringForce.y += braking.y;
            steeringForce.z += braking.z;
        }
        return steeringForce;
    };
    ObstacleAvoidance.prototype.setAvoidanceDistance = function (distance) {
        this.avoidanceDistance = Math.max(0, distance);
    };
    ObstacleAvoidance.prototype.getAvoidanceDistance = function () {
        return this.avoidanceDistance;
    };
    ObstacleAvoidance.prototype.setLateralForce = function (force) {
        this.lateralForce = Math.max(0, force);
    };
    ObstacleAvoidance.prototype.getLateralForce = function () {
        return this.lateralForce;
    };
    ObstacleAvoidance.prototype.setBrakingWeight = function (weight) {
        this.brakingWeight = Math.max(0, weight);
    };
    ObstacleAvoidance.prototype.getBrakingWeight = function () {
        return this.brakingWeight;
    };
    return ObstacleAvoidance;
}(SteeringBehavior_js_1.SteeringBehavior));
exports.ObstacleAvoidance = ObstacleAvoidance;
