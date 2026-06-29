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
exports.Evade = void 0;
var SteeringBehavior_js_1 = require("./SteeringBehavior.js");
var Evade = /** @class */ (function (_super) {
    __extends(Evade, _super);
    function Evade(owner, target, maxPredictionTime, panicDistance, weight) {
        if (maxPredictionTime === void 0) { maxPredictionTime = 1; }
        if (panicDistance === void 0) { panicDistance = 10; }
        if (weight === void 0) { weight = 1; }
        var _this = _super.call(this, owner, weight) || this;
        _this.target = target;
        _this.maxPredictionTime = maxPredictionTime;
        _this.panicDistance = panicDistance;
        return _this;
    }
    Evade.prototype.calculate = function () {
        var position = this.owner.getPosition();
        var velocity = this.owner.getVelocity();
        var targetPosition = this.target.getPosition();
        var targetVelocity = this.target.getVelocity();
        var direction = {
            x: targetPosition.x - position.x,
            y: targetPosition.y - position.y,
            z: targetPosition.z - position.z
        };
        var distance = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
        if (distance > this.panicDistance) {
            return { x: 0, y: 0, z: 0 };
        }
        var speed = Math.sqrt(velocity.x * velocity.x + velocity.y * velocity.y + velocity.z * velocity.z);
        var targetSpeed = Math.sqrt(targetVelocity.x * targetVelocity.x + targetVelocity.y * targetVelocity.y + targetVelocity.z * targetVelocity.z);
        var predictionTime = this.maxPredictionTime;
        if (speed > 0) {
            predictionTime = distance / speed;
        }
        var predictedTarget = {
            x: targetPosition.x + targetVelocity.x * predictionTime,
            y: targetPosition.y + targetVelocity.y * predictionTime,
            z: targetPosition.z + targetVelocity.z * predictionTime
        };
        var desired = {
            x: position.x - predictedTarget.x,
            y: position.y - predictedTarget.y,
            z: position.z - predictedTarget.z
        };
        var predictedDistance = Math.sqrt(desired.x * desired.x + desired.y * desired.y + desired.z * desired.z);
        if (predictedDistance > 0) {
            desired.x = (desired.x / predictedDistance) * this.owner.speed;
            desired.y = (desired.y / predictedDistance) * this.owner.speed;
            desired.z = (desired.z / predictedDistance) * this.owner.speed;
        }
        return {
            x: desired.x - velocity.x,
            y: desired.y - velocity.y,
            z: desired.z - velocity.z
        };
    };
    Evade.prototype.setTarget = function (target) {
        this.target = target;
    };
    Evade.prototype.getTarget = function () {
        return this.target;
    };
    Evade.prototype.setMaxPredictionTime = function (time) {
        this.maxPredictionTime = Math.max(0, time);
    };
    Evade.prototype.getMaxPredictionTime = function () {
        return this.maxPredictionTime;
    };
    Evade.prototype.setPanicDistance = function (distance) {
        this.panicDistance = Math.max(0, distance);
    };
    Evade.prototype.getPanicDistance = function () {
        return this.panicDistance;
    };
    return Evade;
}(SteeringBehavior_js_1.SteeringBehavior));
exports.Evade = Evade;
