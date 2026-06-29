"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsSettings = void 0;
var PhysicsSettings = /** @class */ (function () {
    function PhysicsSettings() {
        this.gravity = [0, -9.81, 0];
        this.solverIterations = 8;
        this.velocityIterations = 8;
        this.substeps = 4;
        this.fixedDeltaTime = 0.02;
        this.ccd = false;
        this.sleeping = true;
        this.maxBodies = 10000;
        this.maxContacts = 1000;
    }
    PhysicsSettings.prototype.setGravity = function (gravity) {
        this.gravity = gravity;
    };
    PhysicsSettings.prototype.getGravity = function () {
        return this.gravity;
    };
    PhysicsSettings.prototype.setSolverIterations = function (iterations) {
        this.solverIterations = iterations;
    };
    PhysicsSettings.prototype.getSolverIterations = function () {
        return this.solverIterations;
    };
    PhysicsSettings.prototype.setVelocityIterations = function (iterations) {
        this.velocityIterations = iterations;
    };
    PhysicsSettings.prototype.getVelocityIterations = function () {
        return this.velocityIterations;
    };
    PhysicsSettings.prototype.setSubsteps = function (substeps) {
        this.substeps = substeps;
    };
    PhysicsSettings.prototype.getSubsteps = function () {
        return this.substeps;
    };
    PhysicsSettings.prototype.setFixedDeltaTime = function (dt) {
        this.fixedDeltaTime = dt;
    };
    PhysicsSettings.prototype.getFixedDeltaTime = function () {
        return this.fixedDeltaTime;
    };
    PhysicsSettings.prototype.setCCD = function (enabled) {
        this.ccd = enabled;
    };
    PhysicsSettings.prototype.getCCD = function () {
        return this.ccd;
    };
    PhysicsSettings.prototype.setSleeping = function (enabled) {
        this.sleeping = enabled;
    };
    PhysicsSettings.prototype.getSleeping = function () {
        return this.sleeping;
    };
    PhysicsSettings.prototype.setMaxBodies = function (max) {
        this.maxBodies = max;
    };
    PhysicsSettings.prototype.getMaxBodies = function () {
        return this.maxBodies;
    };
    PhysicsSettings.prototype.setMaxContacts = function (max) {
        this.maxContacts = max;
    };
    PhysicsSettings.prototype.getMaxContacts = function () {
        return this.maxContacts;
    };
    PhysicsSettings.prototype.reset = function () {
        this.gravity = [0, -9.81, 0];
        this.solverIterations = 8;
        this.velocityIterations = 8;
        this.substeps = 4;
        this.fixedDeltaTime = 0.02;
        this.ccd = false;
        this.sleeping = true;
        this.maxBodies = 10000;
        this.maxContacts = 1000;
    };
    return PhysicsSettings;
}());
exports.PhysicsSettings = PhysicsSettings;
