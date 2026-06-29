"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderModuleManager = void 0;
var ShaderModuleManager = /** @class */ (function () {
    function ShaderModuleManager() {
        this.modules = new Map();
    }
    ShaderModuleManager.prototype.addModule = function (module) {
        this.modules.set(module.id, module);
    };
    ShaderModuleManager.prototype.getModule = function (id) {
        return this.modules.get(id);
    };
    ShaderModuleManager.prototype.listModules = function () {
        return Array.from(this.modules.values());
    };
    ShaderModuleManager.prototype.clear = function () {
        this.modules.clear();
    };
    return ShaderModuleManager;
}());
exports.ShaderModuleManager = ShaderModuleManager;
