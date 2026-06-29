"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderKeywordManager = void 0;
var ShaderKeywordManager = /** @class */ (function () {
    function ShaderKeywordManager() {
        this.keywords = new Map();
    }
    ShaderKeywordManager.prototype.addKeyword = function (keyword) {
        this.keywords.set(keyword.name, keyword);
    };
    ShaderKeywordManager.prototype.getKeyword = function (name) {
        return this.keywords.get(name);
    };
    ShaderKeywordManager.prototype.listKeywords = function () {
        return Array.from(this.keywords.values());
    };
    ShaderKeywordManager.prototype.listByType = function (type) {
        return Array.from(this.keywords.values()).filter(function (k) { return k.type === type; });
    };
    ShaderKeywordManager.prototype.clear = function () {
        this.keywords.clear();
    };
    return ShaderKeywordManager;
}());
exports.ShaderKeywordManager = ShaderKeywordManager;
