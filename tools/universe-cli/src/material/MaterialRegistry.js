"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialRegistry = void 0;
var MaterialRegistry = /** @class */ (function () {
    function MaterialRegistry() {
        this.materials = new Map();
    }
    MaterialRegistry.prototype.register = function (material) {
        this.materials.set(material.id, material);
    };
    MaterialRegistry.prototype.unregister = function (materialId) {
        return this.materials.delete(materialId);
    };
    MaterialRegistry.prototype.find = function (materialId) {
        return this.materials.get(materialId);
    };
    MaterialRegistry.prototype.list = function () {
        return Array.from(this.materials.values());
    };
    MaterialRegistry.prototype.exists = function (materialId) {
        return this.materials.has(materialId);
    };
    MaterialRegistry.prototype.clear = function () {
        this.materials.clear();
    };
    return MaterialRegistry;
}());
exports.MaterialRegistry = MaterialRegistry;
