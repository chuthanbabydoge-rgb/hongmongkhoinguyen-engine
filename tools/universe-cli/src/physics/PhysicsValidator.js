"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsValidator = void 0;
var PhysicsManager_js_1 = require("./PhysicsManager.js");
var PhysicsValidator = /** @class */ (function () {
    function PhysicsValidator() {
    }
    PhysicsValidator.prototype.validateManager = function (manager) {
        var errors = [];
        var warnings = [];
        if (!manager.isInitialized()) {
            errors.push("PhysicsManager is not initialized");
        }
        return {
            valid: errors.length === 0,
            errors: errors,
            warnings: warnings
        };
    };
    PhysicsValidator.prototype.validateWorld = function (world) {
        var errors = [];
        var warnings = [];
        if (!world.id) {
            errors.push("World has no ID");
        }
        if (world.getBodies().length === 0) {
            warnings.push("World has no bodies");
        }
        return {
            valid: errors.length === 0,
            errors: errors,
            warnings: warnings
        };
    };
    PhysicsValidator.prototype.validateRigidbody = function (body) {
        var errors = [];
        var warnings = [];
        if (!body.id) {
            errors.push("Rigidbody has no ID");
        }
        if (body.mass <= 0 && body.type === "dynamic") {
            errors.push("Dynamic Rigidbody must have positive mass");
        }
        if (body.mass < 0) {
            errors.push("Rigidbody mass cannot be negative");
        }
        return {
            valid: errors.length === 0,
            errors: errors,
            warnings: warnings
        };
    };
    PhysicsValidator.prototype.validateCollider = function (collider) {
        var errors = [];
        var warnings = [];
        if (!collider.id) {
            errors.push("Collider has no ID");
        }
        if (collider.layer < 0 || collider.layer >= 32) {
            errors.push("Collider layer must be between 0 and 31");
        }
        return {
            valid: errors.length === 0,
            errors: errors,
            warnings: warnings
        };
    };
    PhysicsValidator.prototype.validateConstraint = function (constraint) {
        var errors = [];
        var warnings = [];
        if (!constraint.id) {
            errors.push("Constraint has no ID");
        }
        if (!constraint.bodyA) {
            errors.push("Constraint must have bodyA");
        }
        if (!constraint.bodyB) {
            errors.push("Constraint must have bodyB");
        }
        return {
            valid: errors.length === 0,
            errors: errors,
            warnings: warnings
        };
    };
    PhysicsValidator.prototype.validateMaterial = function (material) {
        var errors = [];
        var warnings = [];
        if (!material.id) {
            errors.push("PhysicsMaterial has no ID");
        }
        if (material.staticFriction < 0 || material.staticFriction > 1) {
            warnings.push("Static friction should be between 0 and 1");
        }
        if (material.dynamicFriction < 0 || material.dynamicFriction > 1) {
            warnings.push("Dynamic friction should be between 0 and 1");
        }
        if (material.restitution < 0 || material.restitution > 1) {
            warnings.push("Restitution should be between 0 and 1");
        }
        return {
            valid: errors.length === 0,
            errors: errors,
            warnings: warnings
        };
    };
    PhysicsValidator.prototype.validateCurrent = function () {
        var manager = PhysicsManager_js_1.PhysicsManager.getInstance();
        return this.validateManager(manager);
    };
    return PhysicsValidator;
}());
exports.PhysicsValidator = PhysicsValidator;
