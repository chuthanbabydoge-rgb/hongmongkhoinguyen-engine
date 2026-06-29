"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderVariantManager = void 0;
var ShaderVariantManager = /** @class */ (function () {
    function ShaderVariantManager() {
        this.variants = new Map();
    }
    ShaderVariantManager.prototype.create = function (shaderId, keywords, macros) {
        var id = this.generateVariantId(shaderId, keywords);
        var variant = {
            id: id,
            shaderId: shaderId,
            keywords: keywords,
            macros: macros,
            compiled: false,
            binary: ""
        };
        this.variants.set(id, variant);
        return variant;
    };
    ShaderVariantManager.prototype.compile = function (variantId) {
        var variant = this.variants.get(variantId);
        if (variant) {
            variant.compiled = true;
            return true;
        }
        return false;
    };
    ShaderVariantManager.prototype.strip = function (variantId) {
        return this.variants.delete(variantId);
    };
    ShaderVariantManager.prototype.load = function (variantId) {
        return this.variants.get(variantId);
    };
    ShaderVariantManager.prototype.unload = function (variantId) {
        return this.variants.delete(variantId);
    };
    ShaderVariantManager.prototype.listVariants = function (shaderId) {
        return Array.from(this.variants.values()).filter(function (v) { return v.shaderId === shaderId; });
    };
    ShaderVariantManager.prototype.listAll = function () {
        return Array.from(this.variants.values());
    };
    ShaderVariantManager.prototype.clear = function () {
        this.variants.clear();
    };
    ShaderVariantManager.prototype.generateVariantId = function (shaderId, keywords) {
        var keywordStr = keywords.sort().join("_");
        return "".concat(shaderId, "_variant_").concat(keywordStr);
    };
    return ShaderVariantManager;
}());
exports.ShaderVariantManager = ShaderVariantManager;
