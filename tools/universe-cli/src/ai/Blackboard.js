"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Blackboard = void 0;
var Blackboard = /** @class */ (function () {
    function Blackboard(parent) {
        if (parent === void 0) { parent = null; }
        this.data = new Map();
        this.parent = parent;
    }
    Blackboard.prototype.set = function (key, value) {
        this.data.set(key, value);
    };
    Blackboard.prototype.get = function (key) {
        if (this.data.has(key)) {
            return this.data.get(key);
        }
        if (this.parent) {
            return this.parent.get(key);
        }
        return undefined;
    };
    Blackboard.prototype.has = function (key) {
        if (this.data.has(key)) {
            return true;
        }
        if (this.parent) {
            return this.parent.has(key);
        }
        return false;
    };
    Blackboard.prototype.remove = function (key) {
        return this.data.delete(key);
    };
    Blackboard.prototype.clear = function () {
        this.data.clear();
    };
    Blackboard.prototype.getAll = function () {
        return new Map(this.data);
    };
    Blackboard.prototype.getKeys = function () {
        return Array.from(this.data.keys());
    };
    Blackboard.prototype.getSize = function () {
        return this.data.size;
    };
    Blackboard.prototype.setParent = function (parent) {
        this.parent = parent;
    };
    Blackboard.prototype.getParent = function () {
        return this.parent;
    };
    Blackboard.prototype.clone = function () {
        var clone = new Blackboard(this.parent);
        clone.data = new Map(this.data);
        return clone;
    };
    Blackboard.prototype.merge = function (other) {
        var _this = this;
        other.getAll().forEach(function (value, key) {
            _this.set(key, value);
        });
    };
    Blackboard.prototype.toJSON = function () {
        var obj = {};
        this.data.forEach(function (value, key) {
            obj[key] = value;
        });
        return obj;
    };
    Blackboard.prototype.fromJSON = function (obj) {
        var _this = this;
        Object.entries(obj).forEach(function (_a) {
            var key = _a[0], value = _a[1];
            _this.set(key, value);
        });
    };
    return Blackboard;
}());
exports.Blackboard = Blackboard;
