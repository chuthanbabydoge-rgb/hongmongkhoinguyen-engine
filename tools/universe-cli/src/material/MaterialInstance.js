"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialInstance = void 0;
var MaterialInstance = /** @class */ (function () {
    function MaterialInstance(baseMaterial) {
        this.overrides = new Map();
        this.baseMaterial = baseMaterial;
    }
    MaterialInstance.prototype.getBaseMaterial = function () {
        return this.baseMaterial;
    };
    MaterialInstance.prototype.setOverride = function (key, value) {
        this.overrides.set(key, value);
    };
    MaterialInstance.prototype.getOverride = function (key) {
        return this.overrides.get(key);
    };
    MaterialInstance.prototype.getParameter = function (key) {
        var _a;
        return (_a = this.overrides.get(key)) !== null && _a !== void 0 ? _a : this.baseMaterial.parameters[key];
    };
    MaterialInstance.prototype.getTexture = function (key) {
        var override = this.overrides.get(key);
        if (typeof override === "string") {
            return override;
        }
        return this.baseMaterial.textures[key];
    };
    MaterialInstance.prototype.clearOverrides = function () {
        this.overrides.clear();
    };
    MaterialInstance.prototype.hasOverrides = function () {
        return this.overrides.size > 0;
    };
    return MaterialInstance;
}());
exports.MaterialInstance = MaterialInstance;
