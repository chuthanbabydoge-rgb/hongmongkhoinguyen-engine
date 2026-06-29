"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderPreprocessor = void 0;
var ShaderPreprocessor = /** @class */ (function () {
    function ShaderPreprocessor() {
        this.defines = new Map();
    }
    ShaderPreprocessor.prototype.addDefine = function (name, value) {
        if (value === void 0) { value = "1"; }
        this.defines.set(name, value);
    };
    ShaderPreprocessor.prototype.removeDefine = function (name) {
        this.defines.delete(name);
    };
    ShaderPreprocessor.prototype.getDefine = function (name) {
        return this.defines.get(name);
    };
    ShaderPreprocessor.prototype.process = function (source) {
        var processed = source;
        for (var _i = 0, _a = this.defines.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], name_1 = _b[0], value = _b[1];
            var regex = new RegExp("#define\\s+".concat(name_1, "\\s+(\\S+)"), "g");
            processed = processed.replace(regex, "#define ".concat(name_1, " ").concat(value));
        }
        return processed;
    };
    ShaderPreprocessor.prototype.clear = function () {
        this.defines.clear();
    };
    return ShaderPreprocessor;
}());
exports.ShaderPreprocessor = ShaderPreprocessor;
