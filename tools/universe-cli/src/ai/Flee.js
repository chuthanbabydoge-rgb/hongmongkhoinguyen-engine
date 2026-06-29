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
exports.Flee = void 0;
var SteeringBehavior_js_1 = require("./SteeringBehavior.js");
var Flee = /** @class */ (function (_super) {
    __extends(Flee, _super);
    function Flee(owner, target, panicDistance, weight) {
        if (panicDistance === void 0) { panicDistance = 10; }
        if (weight === void 0) { weight = 1; }
        var _this = _super.call(this, owner, weight) || this;
        _this.target = target;
        _this.panicDistance = panicDistance;
        return _this;
    }
    Flee.prototype.calculate = function () {
        var position = this.owner.getPosition();
        var velocity = this.owner.getVelocity();
        var dx = position.x - this.target.x;
        var dy = position.y - this.target.y;
        var dz = position.z - this.target.z;
        var distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (distance > this.panicDistance) {
            return { x: 0, y: 0, z: 0 };
        }
        var desired = {
            x: dx,
            y: dy,
            z: dz
        };
        if (distance > 0) {
            desired.x = (desired.x / distance) * this.owner.speed;
            desired.y = (desired.y / distance) * this.owner.speed;
            desired.z = (desired.z / distance) * this.owner.speed;
        }
        return {
            x: desired.x - velocity.x,
            y: desired.y - velocity.y,
            z: desired.z - velocity.z
        };
    };
    Flee.prototype.setTarget = function (target) {
        this.target = target;
    };
    Flee.prototype.getTarget = function () {
        return __assign({}, this.target);
    };
    Flee.prototype.setPanicDistance = function (distance) {
        this.panicDistance = Math.max(0, distance);
    };
    Flee.prototype.getPanicDistance = function () {
        return this.panicDistance;
    };
    return Flee;
}(SteeringBehavior_js_1.SteeringBehavior));
exports.Flee = Flee;
