"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderBinaryManager = void 0;
var ShaderBinaryManager = /** @class */ (function () {
    function ShaderBinaryManager() {
        this.binaries = new Map();
    }
    ShaderBinaryManager.prototype.addBinary = function (binary) {
        this.binaries.set(binary.id, binary);
    };
    ShaderBinaryManager.prototype.getBinary = function (id) {
        return this.binaries.get(id);
    };
    ShaderBinaryManager.prototype.findByShader = function (shaderId) {
        return Array.from(this.binaries.values()).filter(function (b) { return b.shaderId === shaderId; });
    };
    ShaderBinaryManager.prototype.clear = function () {
        this.binaries.clear();
    };
    return ShaderBinaryManager;
}());
exports.ShaderBinaryManager = ShaderBinaryManager;
