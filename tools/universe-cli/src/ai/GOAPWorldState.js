"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GOAPWorldState = void 0;
var GOAPWorldState = /** @class */ (function () {
    function GOAPWorldState() {
        this.data = new Map();
    }
    GOAPWorldState.prototype.set = function (key, value) {
        this.data.set(key, value);
    };
    GOAPWorldState.prototype.get = function (key) {
        return this.data.get(key);
    };
    GOAPWorldState.prototype.has = function (key) {
        return this.data.has(key);
    };
    GOAPWorldState.prototype.remove = function (key) {
        this.data.delete(key);
    };
    GOAPWorldState.prototype.clear = function () {
        this.data.clear();
    };
    GOAPWorldState.prototype.getAll = function () {
        return new Map(this.data);
    };
    GOAPWorldState.prototype.getKeys = function () {
        return Array.from(this.data.keys());
    };
    GOAPWorldState.prototype.clone = function () {
        var clone = new GOAPWorldState();
        clone.data = new Map(this.data);
        return clone;
    };
    GOAPWorldState.prototype.equals = function (other) {
        if (this.data.size !== other.data.size) {
            return false;
        }
        for (var _i = 0, _a = this.data; _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], value = _b[1];
            var otherValue = other.get(key);
            if (otherValue !== value) {
                return false;
            }
        }
        return true;
    };
    return GOAPWorldState;
}());
exports.GOAPWorldState = GOAPWorldState;
