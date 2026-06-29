"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialPropertyBlock = void 0;
var MaterialPropertyBlock = /** @class */ (function () {
    function MaterialPropertyBlock() {
        this.properties = new Map();
    }
    MaterialPropertyBlock.prototype.setProperty = function (name, type, value) {
        this.properties.set(name, { name: name, type: type, value: value });
    };
    MaterialPropertyBlock.prototype.getProperty = function (name) {
        return this.properties.get(name);
    };
    MaterialPropertyBlock.prototype.removeProperty = function (name) {
        return this.properties.delete(name);
    };
    MaterialPropertyBlock.prototype.hasProperty = function (name) {
        return this.properties.has(name);
    };
    MaterialPropertyBlock.prototype.getProperties = function () {
        return Array.from(this.properties.values());
    };
    MaterialPropertyBlock.prototype.clear = function () {
        this.properties.clear();
    };
    MaterialPropertyBlock.prototype.copy = function () {
        var block = new MaterialPropertyBlock();
        for (var _i = 0, _a = this.properties.values(); _i < _a.length; _i++) {
            var property = _a[_i];
            block.setProperty(property.name, property.type, property.value);
        }
        return block;
    };
    MaterialPropertyBlock.prototype.merge = function (other) {
        for (var _i = 0, _a = other.getProperties(); _i < _a.length; _i++) {
            var property = _a[_i];
            this.setProperty(property.name, property.type, property.value);
        }
    };
    return MaterialPropertyBlock;
}());
exports.MaterialPropertyBlock = MaterialPropertyBlock;
