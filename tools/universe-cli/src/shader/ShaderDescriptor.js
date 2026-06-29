"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DescriptorManager = void 0;
var DescriptorManager = /** @class */ (function () {
    function DescriptorManager() {
        this.descriptors = new Map();
    }
    DescriptorManager.prototype.addDescriptor = function (descriptor) {
        var key = "".concat(descriptor.set, "_").concat(descriptor.binding);
        this.descriptors.set(key, descriptor);
    };
    DescriptorManager.prototype.getDescriptor = function (set, binding) {
        var key = "".concat(set, "_").concat(binding);
        return this.descriptors.get(key);
    };
    DescriptorManager.prototype.listDescriptors = function () {
        return Array.from(this.descriptors.values());
    };
    DescriptorManager.prototype.listBySet = function (set) {
        return Array.from(this.descriptors.values()).filter(function (d) { return d.set === set; });
    };
    DescriptorManager.prototype.clear = function () {
        this.descriptors.clear();
    };
    return DescriptorManager;
}());
exports.DescriptorManager = DescriptorManager;
