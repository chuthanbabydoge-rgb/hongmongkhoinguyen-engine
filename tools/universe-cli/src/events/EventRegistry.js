"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventRegistry = void 0;
var EventRegistry = /** @class */ (function () {
    function EventRegistry() {
        this.subscriptions = new Map();
    }
    EventRegistry.prototype.subscribe = function (eventType, subscription) {
        var _this = this;
        var _a;
        var existing = (_a = this.subscriptions.get(eventType)) !== null && _a !== void 0 ? _a : [];
        existing.push(subscription);
        existing.sort(function (a, b) { return _this.priorityToNumber(b.priority) - _this.priorityToNumber(a.priority); });
        this.subscriptions.set(eventType, existing);
    };
    EventRegistry.prototype.unsubscribe = function (eventType, subscriptionId) {
        var existing = this.subscriptions.get(eventType);
        if (!existing)
            return;
        var filtered = existing.filter(function (sub) { return sub.id !== subscriptionId; });
        if (filtered.length === 0) {
            this.subscriptions.delete(eventType);
        }
        else {
            this.subscriptions.set(eventType, filtered);
        }
    };
    EventRegistry.prototype.get = function (eventType) {
        var _a;
        return (_a = this.subscriptions.get(eventType)) !== null && _a !== void 0 ? _a : [];
    };
    EventRegistry.prototype.getAll = function () {
        return new Map(this.subscriptions);
    };
    EventRegistry.prototype.clear = function (eventType) {
        if (eventType) {
            this.subscriptions.delete(eventType);
        }
        else {
            this.subscriptions.clear();
        }
    };
    EventRegistry.prototype.count = function (eventType) {
        var _a, _b;
        return (_b = (_a = this.subscriptions.get(eventType)) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0;
    };
    EventRegistry.prototype.priorityToNumber = function (priority) {
        var _a;
        var priorityMap = {
            low: 1,
            normal: 2,
            high: 3,
            critical: 4
        };
        return (_a = priorityMap[priority]) !== null && _a !== void 0 ? _a : 2;
    };
    return EventRegistry;
}());
exports.EventRegistry = EventRegistry;
