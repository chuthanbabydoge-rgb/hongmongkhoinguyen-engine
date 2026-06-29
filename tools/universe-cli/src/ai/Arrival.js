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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Arrival = void 0;
var SteeringBehavior_js_1 = require("./SteeringBehavior.js");
var Arrival = /** @class */ (function (_super) {
    __extends(Arrival, _super);
    function Arrival(owner, target, slowingDistance, stopDistance, weight) {
        if (slowingDistance === void 0) { slowingDistance = 5; }
        if (stopDistance === void 0) { stopDistance = 0.5; }
        if (weight === void 0) { weight = 1; }
        var _this = _super.call(this, owner, weight) || this;
        _this.target = target;
        _this.slowingDistance = slowingDistance;
        _this.stopDistance = stopDistance;
        return _this;
    }
    Arrival.prototype.calculate = function () {
        var position = this.owner.getPosition();
        var velocity = this.owner.getVelocity();
        var desired = {
            x: this.target.x - position.x,
            y: this.target.y - position.y,
            z: this.target.z - position.z
        };
        var distance = Math.sqrt(desired.x * desired.x + desired.y * desired.y + desired.z * desired.z);
        if (distance < this.stopDistance) {
            return {
                x: -velocity.x,
                y: -velocity.y,
                z: -velocity.z
            };
        }
        var speed = this.owner.speed;
        if (distance < this.slowingDistance) {
            speed = speed * (distance / this.slowingDistance);
        }
        if (distance > 0) {
            desired.x = (desired.x / distance) * speed;
            desired.y = (desired.y / distance) * speed;
            desired.z = (desired.z / distance) * speed;
        }
        return {
            x: desired.x - velocity.x,
            y: desired.y - velocity.y,
            z: desired.z - velocity.z
        };
    };
    Arrival.prototype.setTarget = function (target) {
        this.target = target;
    };
    Arrival.prototype.getTarget = function () {
        return __assign({}, this.target);
    };
    Arrival.prototype.setSlowingDistance = function (distance) {
        this.slowingDistance = Math.max(0, distance);
    };
    Arrival.prototype.getSlowingDistance = function () {
        return this.slowingDistance;
    };
    Arrival.prototype.setStopDistance = function (distance) {
        this.stopDistance = Math.max(0, distance);
    };
    Arrival.prototype.getStopDistance = function () {
        return this.stopDistance;
    };
    return Arrival;
}(SteeringBehavior_js_1.SteeringBehavior));
exports.Arrival = Arrival;
