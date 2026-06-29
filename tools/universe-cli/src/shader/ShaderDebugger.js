"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderDebugger = void 0;
var ShaderDebugger = /** @class */ (function () {
    function ShaderDebugger() {
        this.debugInfo = new Map();
    }
    ShaderDebugger.prototype.addInfo = function (shaderId, info) {
        var _a;
        var infos = (_a = this.debugInfo.get(shaderId)) !== null && _a !== void 0 ? _a : [];
        infos.push(info);
        this.debugInfo.set(shaderId, infos);
    };
    ShaderDebugger.prototype.getInfo = function (shaderId) {
        var _a;
        return (_a = this.debugInfo.get(shaderId)) !== null && _a !== void 0 ? _a : [];
    };
    ShaderDebugger.prototype.getErrors = function (shaderId) {
        return this.getInfo(shaderId).filter(function (i) { return i.severity === "error"; });
    };
    ShaderDebugger.prototype.getWarnings = function (shaderId) {
        return this.getInfo(shaderId).filter(function (i) { return i.severity === "warning"; });
    };
    ShaderDebugger.prototype.clear = function (shaderId) {
        this.debugInfo.delete(shaderId);
    };
    ShaderDebugger.prototype.clearAll = function () {
        this.debugInfo.clear();
    };
    return ShaderDebugger;
}());
exports.ShaderDebugger = ShaderDebugger;
