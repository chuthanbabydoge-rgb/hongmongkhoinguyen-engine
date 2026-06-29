"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollisionSystem = void 0;
var CollisionSystem = /** @class */ (function () {
    function CollisionSystem() {
        this.activeCollisions = new Map();
        this.eventHandlers = new Map();
    }
    CollisionSystem.prototype.registerHandler = function (colliderId, events) {
        this.eventHandlers.set(colliderId, events);
    };
    CollisionSystem.prototype.unregisterHandler = function (colliderId) {
        this.eventHandlers.delete(colliderId);
    };
    CollisionSystem.prototype.processCollision = function (manifold) {
        var key = "".concat(manifold.colliderA.id, "_").concat(manifold.colliderB.id);
        var existing = this.activeCollisions.get(key);
        var collision = {
            colliderA: manifold.colliderA,
            colliderB: manifold.colliderB,
            contacts: manifold.contacts,
            normal: manifold.normal,
            impulse: manifold.impulse,
            relativeVelocity: manifold.relativeVelocity,
            separation: manifold.separation
        };
        if (!existing) {
            // Collision enter
            this.triggerEnter(manifold.colliderA, collision);
            this.triggerEnter(manifold.colliderB, collision);
            this.activeCollisions.set(key, collision);
        }
        else {
            // Collision stay
            this.triggerStay(manifold.colliderA, collision);
            this.triggerStay(manifold.colliderB, collision);
            this.activeCollisions.set(key, collision);
        }
    };
    CollisionSystem.prototype.processSeparation = function (colliderA, colliderB) {
        var key = "".concat(colliderA.id, "_").concat(colliderB.id);
        var existing = this.activeCollisions.get(key);
        if (existing) {
            // Collision exit
            this.triggerExit(colliderA, existing);
            this.triggerExit(colliderB, existing);
            this.activeCollisions.delete(key);
        }
    };
    CollisionSystem.prototype.triggerEnter = function (collider, collision) {
        var handler = this.eventHandlers.get(collider.id);
        if (handler === null || handler === void 0 ? void 0 : handler.onCollisionEnter) {
            handler.onCollisionEnter(collision);
        }
    };
    CollisionSystem.prototype.triggerStay = function (collider, collision) {
        var handler = this.eventHandlers.get(collider.id);
        if (handler === null || handler === void 0 ? void 0 : handler.onCollisionStay) {
            handler.onCollisionStay(collision);
        }
    };
    CollisionSystem.prototype.triggerExit = function (collider, collision) {
        var handler = this.eventHandlers.get(collider.id);
        if (handler === null || handler === void 0 ? void 0 : handler.onCollisionExit) {
            handler.onCollisionExit(collision);
        }
    };
    CollisionSystem.prototype.getActiveCollisions = function () {
        return Array.from(this.activeCollisions.values());
    };
    CollisionSystem.prototype.clear = function () {
        this.activeCollisions.clear();
    };
    return CollisionSystem;
}());
exports.CollisionSystem = CollisionSystem;
