"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsMaterialUtils = exports.PhysicsMaterialBuilder = exports.CombineMode = void 0;
var Physics_js_1 = require("./Physics.js");
var CombineMode;
(function (CombineMode) {
    CombineMode["Average"] = "average";
    CombineMode["Multiply"] = "multiply";
    CombineMode["Minimum"] = "minimum";
    CombineMode["Maximum"] = "maximum";
})(CombineMode || (exports.CombineMode = CombineMode = {}));
var PhysicsMaterialBuilder = /** @class */ (function () {
    function PhysicsMaterialBuilder() {
        this.material = {
            name: "default",
            staticFriction: 0.5,
            dynamicFriction: 0.5,
            restitution: 0.0,
            combineMode: CombineMode.Average
        };
    }
    PhysicsMaterialBuilder.prototype.setName = function (name) {
        this.material.name = name;
        return this;
    };
    PhysicsMaterialBuilder.prototype.setStaticFriction = function (staticFriction) {
        this.material.staticFriction = staticFriction;
        return this;
    };
    PhysicsMaterialBuilder.prototype.setDynamicFriction = function (dynamicFriction) {
        this.material.dynamicFriction = dynamicFriction;
        return this;
    };
    PhysicsMaterialBuilder.prototype.setRestitution = function (restitution) {
        this.material.restitution = restitution;
        return this;
    };
    PhysicsMaterialBuilder.prototype.setCombineMode = function (combineMode) {
        this.material.combineMode = combineMode;
        return this;
    };
    PhysicsMaterialBuilder.prototype.build = function () {
        return {
            id: (0, Physics_js_1.createPhysicsId)(),
            name: this.material.name,
            staticFriction: this.material.staticFriction,
            dynamicFriction: this.material.dynamicFriction,
            restitution: this.material.restitution,
            combineMode: this.material.combineMode
        };
    };
    return PhysicsMaterialBuilder;
}());
exports.PhysicsMaterialBuilder = PhysicsMaterialBuilder;
var PhysicsMaterialUtils = /** @class */ (function () {
    function PhysicsMaterialUtils() {
    }
    PhysicsMaterialUtils.combineFriction = function (materialA, materialB) {
        var mode = materialA.combineMode;
        var a = materialA.staticFriction;
        var b = materialB.staticFriction;
        switch (mode) {
            case CombineMode.Average:
                return (a + b) / 2;
            case CombineMode.Multiply:
                return a * b;
            case CombineMode.Minimum:
                return Math.min(a, b);
            case CombineMode.Maximum:
                return Math.max(a, b);
        }
    };
    PhysicsMaterialUtils.combineRestitution = function (materialA, materialB) {
        var mode = materialA.combineMode;
        var a = materialA.restitution;
        var b = materialB.restitution;
        switch (mode) {
            case CombineMode.Average:
                return (a + b) / 2;
            case CombineMode.Multiply:
                return a * b;
            case CombineMode.Minimum:
                return Math.min(a, b);
            case CombineMode.Maximum:
                return Math.max(a, b);
        }
    };
    return PhysicsMaterialUtils;
}());
exports.PhysicsMaterialUtils = PhysicsMaterialUtils;
