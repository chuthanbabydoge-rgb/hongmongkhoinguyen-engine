"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderMacroManager = void 0;
var ShaderMacroManager = /** @class */ (function () {
    function ShaderMacroManager() {
        this.macros = new Map();
    }
    ShaderMacroManager.prototype.addMacro = function (macro) {
        this.macros.set(macro.name, macro);
    };
    ShaderMacroManager.prototype.getMacro = function (name) {
        return this.macros.get(name);
    };
    ShaderMacroManager.prototype.listMacros = function () {
        return Array.from(this.macros.values());
    };
    ShaderMacroManager.prototype.listByType = function (type) {
        return Array.from(this.macros.values()).filter(function (m) { return m.type === type; });
    };
    ShaderMacroManager.prototype.clear = function () {
        this.macros.clear();
    };
    return ShaderMacroManager;
}());
exports.ShaderMacroManager = ShaderMacroManager;
