"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TriggerSystem = void 0;
var TriggerSystem = /** @class */ (function () {
    function TriggerSystem() {
        this.activeTriggers = new Map();
        this.eventHandlers = new Map();
    }
    TriggerSystem.prototype.registerHandler = function (colliderId, events) {
        this.eventHandlers.set(colliderId, events);
    };
    TriggerSystem.prototype.unregisterHandler = function (colliderId) {
        this.eventHandlers.delete(colliderId);
    };
    TriggerSystem.prototype.processEnter = function (colliderA, colliderB) {
        if (!colliderA.isTrigger && !colliderB.isTrigger)
            return;
        var triggerA = colliderA.isTrigger ? colliderA : colliderB;
        var other = colliderA.isTrigger ? colliderB : colliderA;
        var key = "".concat(triggerA.id, "_").concat(other.id);
        if (!this.activeTriggers.has(key)) {
            var trigger = { collider: triggerA, other: other };
            this.activeTriggers.set(key, trigger);
            this.triggerEnter(triggerA, trigger);
        }
    };
    TriggerSystem.prototype.processStay = function (colliderA, colliderB) {
        if (!colliderA.isTrigger && !colliderB.isTrigger)
            return;
        var triggerA = colliderA.isTrigger ? colliderA : colliderB;
        var other = colliderA.isTrigger ? colliderB : colliderA;
        var key = "".concat(triggerA.id, "_").concat(other.id);
        var existing = this.activeTriggers.get(key);
        if (existing) {
            this.triggerStay(triggerA, existing);
        }
    };
    TriggerSystem.prototype.processExit = function (colliderA, colliderB) {
        if (!colliderA.isTrigger && !colliderB.isTrigger)
            return;
        var triggerA = colliderA.isTrigger ? colliderA : colliderB;
        var other = colliderA.isTrigger ? colliderB : colliderA;
        var key = "".concat(triggerA.id, "_").concat(other.id);
        var existing = this.activeTriggers.get(key);
        if (existing) {
            this.triggerExit(triggerA, existing);
            this.activeTriggers.delete(key);
        }
    };
    TriggerSystem.prototype.triggerEnter = function (collider, trigger) {
        var handler = this.eventHandlers.get(collider.id);
        if (handler === null || handler === void 0 ? void 0 : handler.onTriggerEnter) {
            handler.onTriggerEnter(trigger);
        }
    };
    TriggerSystem.prototype.triggerStay = function (collider, trigger) {
        var handler = this.eventHandlers.get(collider.id);
        if (handler === null || handler === void 0 ? void 0 : handler.onTriggerStay) {
            handler.onTriggerStay(trigger);
        }
    };
    TriggerSystem.prototype.triggerExit = function (collider, trigger) {
        var handler = this.eventHandlers.get(collider.id);
        if (handler === null || handler === void 0 ? void 0 : handler.onTriggerExit) {
            handler.onTriggerExit(trigger);
        }
    };
    TriggerSystem.prototype.getActiveTriggers = function () {
        return Array.from(this.activeTriggers.values());
    };
    TriggerSystem.prototype.clear = function () {
        this.activeTriggers.clear();
    };
    return TriggerSystem;
}());
exports.TriggerSystem = TriggerSystem;
