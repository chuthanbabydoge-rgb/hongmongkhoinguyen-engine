"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BindingManager = void 0;
var BindingManager = /** @class */ (function () {
    function BindingManager() {
        this.bindings = new Map();
    }
    BindingManager.prototype.addBinding = function (binding) {
        var key = "".concat(binding.set, "_").concat(binding.binding);
        this.bindings.set(key, binding);
    };
    BindingManager.prototype.getBinding = function (set, binding) {
        var key = "".concat(set, "_").concat(binding);
        return this.bindings.get(key);
    };
    BindingManager.prototype.listBindings = function () {
        return Array.from(this.bindings.values());
    };
    BindingManager.prototype.listBySet = function (set) {
        return Array.from(this.bindings.values()).filter(function (b) { return b.set === set; });
    };
    BindingManager.prototype.clear = function () {
        this.bindings.clear();
    };
    return BindingManager;
}());
exports.BindingManager = BindingManager;
