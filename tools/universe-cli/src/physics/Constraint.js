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
exports.DistanceConstraintBuilder = exports.SpringConstraintBuilder = exports.ConstraintBuilder = exports.ConstraintType = void 0;
var Physics_js_1 = require("./Physics.js");
var ConstraintType;
(function (ConstraintType) {
    ConstraintType["Fixed"] = "fixed";
    ConstraintType["Hinge"] = "hinge";
    ConstraintType["Slider"] = "slider";
    ConstraintType["Spring"] = "spring";
    ConstraintType["Distance"] = "distance";
    ConstraintType["Cone"] = "cone";
    ConstraintType["SixDOF"] = "6dof";
    ConstraintType["Point"] = "point";
})(ConstraintType || (exports.ConstraintType = ConstraintType = {}));
var ConstraintBuilder = /** @class */ (function () {
    function ConstraintBuilder() {
        this.constraint = {
            type: ConstraintType.Fixed,
            bodyA: "",
            bodyB: "",
            anchorA: [0, 0, 0],
            anchorB: [0, 0, 0],
            enabled: true,
            breakForce: Infinity,
            breakTorque: Infinity
        };
    }
    ConstraintBuilder.prototype.setType = function (type) {
        this.constraint.type = type;
        return this;
    };
    ConstraintBuilder.prototype.setBodyA = function (bodyA) {
        this.constraint.bodyA = bodyA;
        return this;
    };
    ConstraintBuilder.prototype.setBodyB = function (bodyB) {
        this.constraint.bodyB = bodyB;
        return this;
    };
    ConstraintBuilder.prototype.setAnchorA = function (anchorA) {
        this.constraint.anchorA = anchorA;
        return this;
    };
    ConstraintBuilder.prototype.setAnchorB = function (anchorB) {
        this.constraint.anchorB = anchorB;
        return this;
    };
    ConstraintBuilder.prototype.setEnabled = function (enabled) {
        this.constraint.enabled = enabled;
        return this;
    };
    ConstraintBuilder.prototype.setBreakForce = function (breakForce) {
        this.constraint.breakForce = breakForce;
        return this;
    };
    ConstraintBuilder.prototype.setBreakTorque = function (breakTorque) {
        this.constraint.breakTorque = breakTorque;
        return this;
    };
    ConstraintBuilder.prototype.build = function () {
        return {
            id: (0, Physics_js_1.createPhysicsId)(),
            type: this.constraint.type,
            bodyA: this.constraint.bodyA,
            bodyB: this.constraint.bodyB,
            anchorA: this.constraint.anchorA,
            anchorB: this.constraint.anchorB,
            enabled: this.constraint.enabled,
            breakForce: this.constraint.breakForce,
            breakTorque: this.constraint.breakTorque
        };
    };
    return ConstraintBuilder;
}());
exports.ConstraintBuilder = ConstraintBuilder;
var SpringConstraintBuilder = /** @class */ (function (_super) {
    __extends(SpringConstraintBuilder, _super);
    function SpringConstraintBuilder() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.stiffness = 10.0;
        _this.damping = 0.5;
        _this.restLength = 1.0;
        return _this;
    }
    SpringConstraintBuilder.prototype.setStiffness = function (stiffness) {
        this.stiffness = stiffness;
        return this;
    };
    SpringConstraintBuilder.prototype.setDamping = function (damping) {
        this.damping = damping;
        return this;
    };
    SpringConstraintBuilder.prototype.setRestLength = function (restLength) {
        this.restLength = restLength;
        return this;
    };
    SpringConstraintBuilder.prototype.build = function () {
        this.setType(ConstraintType.Spring);
        return _super.prototype.build.call(this);
    };
    return SpringConstraintBuilder;
}(ConstraintBuilder));
exports.SpringConstraintBuilder = SpringConstraintBuilder;
var DistanceConstraintBuilder = /** @class */ (function (_super) {
    __extends(DistanceConstraintBuilder, _super);
    function DistanceConstraintBuilder() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.distance = 1.0;
        return _this;
    }
    DistanceConstraintBuilder.prototype.setDistance = function (distance) {
        this.distance = distance;
        return this;
    };
    DistanceConstraintBuilder.prototype.build = function () {
        this.setType(ConstraintType.Distance);
        return _super.prototype.build.call(this);
    };
    return DistanceConstraintBuilder;
}(ConstraintBuilder));
exports.DistanceConstraintBuilder = DistanceConstraintBuilder;
