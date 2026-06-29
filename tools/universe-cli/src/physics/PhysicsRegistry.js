"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsRegistry = void 0;
var PhysicsRegistry = /** @class */ (function () {
    function PhysicsRegistry() {
        this.managers = new Map();
        this.worlds = new Map();
        this.bodies = new Map();
        this.colliders = new Map();
        this.constraints = new Map();
        this.characterControllers = new Map();
        this.vehicleControllers = new Map();
        this.materials = new Map();
    }
    PhysicsRegistry.getInstance = function () {
        if (!PhysicsRegistry.instance) {
            PhysicsRegistry.instance = new PhysicsRegistry();
        }
        return PhysicsRegistry.instance;
    };
    PhysicsRegistry.prototype.registerManager = function (id, manager) {
        this.managers.set(id, manager);
    };
    PhysicsRegistry.prototype.unregisterManager = function (id) {
        return this.managers.delete(id);
    };
    PhysicsRegistry.prototype.getManager = function (id) {
        return this.managers.get(id);
    };
    PhysicsRegistry.prototype.listManagers = function () {
        return Array.from(this.managers.values());
    };
    PhysicsRegistry.prototype.registerWorld = function (id, world) {
        this.worlds.set(id, world);
    };
    PhysicsRegistry.prototype.unregisterWorld = function (id) {
        return this.worlds.delete(id);
    };
    PhysicsRegistry.prototype.getWorld = function (id) {
        return this.worlds.get(id);
    };
    PhysicsRegistry.prototype.listWorlds = function () {
        return Array.from(this.worlds.values());
    };
    PhysicsRegistry.prototype.registerBody = function (id, body) {
        this.bodies.set(id, body);
    };
    PhysicsRegistry.prototype.unregisterBody = function (id) {
        return this.bodies.delete(id);
    };
    PhysicsRegistry.prototype.getBody = function (id) {
        return this.bodies.get(id);
    };
    PhysicsRegistry.prototype.listBodies = function () {
        return Array.from(this.bodies.values());
    };
    PhysicsRegistry.prototype.registerCollider = function (id, collider) {
        this.colliders.set(id, collider);
    };
    PhysicsRegistry.prototype.unregisterCollider = function (id) {
        return this.colliders.delete(id);
    };
    PhysicsRegistry.prototype.getCollider = function (id) {
        return this.colliders.get(id);
    };
    PhysicsRegistry.prototype.listColliders = function () {
        return Array.from(this.colliders.values());
    };
    PhysicsRegistry.prototype.registerConstraint = function (id, constraint) {
        this.constraints.set(id, constraint);
    };
    PhysicsRegistry.prototype.unregisterConstraint = function (id) {
        return this.constraints.delete(id);
    };
    PhysicsRegistry.prototype.getConstraint = function (id) {
        return this.constraints.get(id);
    };
    PhysicsRegistry.prototype.listConstraints = function () {
        return Array.from(this.constraints.values());
    };
    PhysicsRegistry.prototype.registerCharacterController = function (id, controller) {
        this.characterControllers.set(id, controller);
    };
    PhysicsRegistry.prototype.unregisterCharacterController = function (id) {
        return this.characterControllers.delete(id);
    };
    PhysicsRegistry.prototype.getCharacterController = function (id) {
        return this.characterControllers.get(id);
    };
    PhysicsRegistry.prototype.listCharacterControllers = function () {
        return Array.from(this.characterControllers.values());
    };
    PhysicsRegistry.prototype.registerVehicleController = function (id, controller) {
        this.vehicleControllers.set(id, controller);
    };
    PhysicsRegistry.prototype.unregisterVehicleController = function (id) {
        return this.vehicleControllers.delete(id);
    };
    PhysicsRegistry.prototype.getVehicleController = function (id) {
        return this.vehicleControllers.get(id);
    };
    PhysicsRegistry.prototype.listVehicleControllers = function () {
        return Array.from(this.vehicleControllers.values());
    };
    PhysicsRegistry.prototype.registerMaterial = function (id, material) {
        this.materials.set(id, material);
    };
    PhysicsRegistry.prototype.unregisterMaterial = function (id) {
        return this.materials.delete(id);
    };
    PhysicsRegistry.prototype.getMaterial = function (id) {
        return this.materials.get(id);
    };
    PhysicsRegistry.prototype.listMaterials = function () {
        return Array.from(this.materials.values());
    };
    PhysicsRegistry.prototype.clear = function () {
        this.managers.clear();
        this.worlds.clear();
        this.bodies.clear();
        this.colliders.clear();
        this.constraints.clear();
        this.characterControllers.clear();
        this.vehicleControllers.clear();
        this.materials.clear();
    };
    return PhysicsRegistry;
}());
exports.PhysicsRegistry = PhysicsRegistry;
