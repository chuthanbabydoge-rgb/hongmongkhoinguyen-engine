"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialLibrary = void 0;
var MaterialLibrary = /** @class */ (function () {
    function MaterialLibrary() {
        this.materials = new Map();
        this.categories = new Map();
    }
    MaterialLibrary.prototype.addMaterial = function (material, category) {
        var _a;
        if (category === void 0) { category = "default"; }
        this.materials.set(material.id, material);
        var categoryMaterials = (_a = this.categories.get(category)) !== null && _a !== void 0 ? _a : [];
        categoryMaterials.push(material.id);
        this.categories.set(category, categoryMaterials);
    };
    MaterialLibrary.prototype.removeMaterial = function (materialId) {
        this.materials.delete(materialId);
        for (var _i = 0, _a = this.categories.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], category = _b[0], materials = _b[1];
            var index = materials.indexOf(materialId);
            if (index !== -1) {
                materials.splice(index, 1);
            }
        }
    };
    MaterialLibrary.prototype.getMaterial = function (materialId) {
        return this.materials.get(materialId);
    };
    MaterialLibrary.prototype.getMaterialsByCategory = function (category) {
        var _a;
        var materialIds = (_a = this.categories.get(category)) !== null && _a !== void 0 ? _a : [];
        var materials = [];
        for (var _i = 0, materialIds_1 = materialIds; _i < materialIds_1.length; _i++) {
            var id = materialIds_1[_i];
            var material = this.materials.get(id);
            if (material) {
                materials.push(material);
            }
        }
        return materials;
    };
    MaterialLibrary.prototype.listCategories = function () {
        return Array.from(this.categories.keys());
    };
    MaterialLibrary.prototype.listAllMaterials = function () {
        return Array.from(this.materials.values());
    };
    MaterialLibrary.prototype.clear = function () {
        this.materials.clear();
        this.categories.clear();
    };
    return MaterialLibrary;
}());
exports.MaterialLibrary = MaterialLibrary;
