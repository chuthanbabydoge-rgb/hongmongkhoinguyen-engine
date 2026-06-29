"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsFactory = void 0;
var PhysicsManager_js_1 = require("./PhysicsManager.js");
var Rigidbody_js_1 = require("./Rigidbody.js");
var Collider_js_1 = require("./Collider.js");
var Constraint_js_1 = require("./Constraint.js");
var CharacterController_js_1 = require("./CharacterController.js");
var VehicleController_js_1 = require("./VehicleController.js");
var PhysicsMaterial_js_1 = require("./PhysicsMaterial.js");
var PhysicsFactory = /** @class */ (function () {
    function PhysicsFactory() {
    }
    PhysicsFactory.createManager = function () {
        return PhysicsManager_js_1.PhysicsManager.getInstance();
    };
    PhysicsFactory.createWorld = function (id, settings) {
        var manager = PhysicsManager_js_1.PhysicsManager.getInstance();
        return manager.createWorld(id);
    };
    PhysicsFactory.createRigidbody = function (builder) {
        if (builder) {
            return builder.build();
        }
        return new Rigidbody_js_1.RigidbodyBuilder().build();
    };
    PhysicsFactory.createCollider = function (builder) {
        if (builder) {
            return builder.build();
        }
        return new Collider_js_1.ColliderBuilder().build();
    };
    PhysicsFactory.createBoxCollider = function (size) {
        return new Collider_js_1.BoxColliderBuilder().setSize(size).build();
    };
    PhysicsFactory.createSphereCollider = function (radius) {
        return new Collider_js_1.SphereColliderBuilder().setRadius(radius).build();
    };
    PhysicsFactory.createCapsuleCollider = function (radius, height) {
        return new Collider_js_1.CapsuleColliderBuilder().setRadius(radius).setHeight(height).build();
    };
    PhysicsFactory.createConstraint = function (builder) {
        if (builder) {
            return builder.build();
        }
        return new Constraint_js_1.ConstraintBuilder().build();
    };
    PhysicsFactory.createSpringConstraint = function () {
        return new Constraint_js_1.SpringConstraintBuilder().build();
    };
    PhysicsFactory.createDistanceConstraint = function () {
        return new Constraint_js_1.DistanceConstraintBuilder().build();
    };
    PhysicsFactory.createCharacterController = function (builder) {
        if (builder) {
            return builder.build();
        }
        return new CharacterController_js_1.CharacterControllerBuilder().build();
    };
    PhysicsFactory.createVehicleController = function (builder) {
        if (builder) {
            return builder.build();
        }
        return new VehicleController_js_1.VehicleControllerBuilder().build();
    };
    PhysicsFactory.createWheel = function (builder) {
        if (builder) {
            return builder.build();
        }
        return new VehicleController_js_1.WheelBuilder().build();
    };
    PhysicsFactory.createPhysicsMaterial = function (builder) {
        if (builder) {
            return builder.build();
        }
        return new PhysicsMaterial_js_1.PhysicsMaterialBuilder().build();
    };
    return PhysicsFactory;
}());
exports.PhysicsFactory = PhysicsFactory;
