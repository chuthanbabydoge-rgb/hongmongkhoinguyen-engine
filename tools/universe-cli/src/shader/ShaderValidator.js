"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderValidator = void 0;
var ShaderValidator = /** @class */ (function () {
    function ShaderValidator() {
    }
    ShaderValidator.prototype.validate = function (shader) {
        var errors = [];
        var warnings = [];
        if (!shader.id) {
            errors.push("Shader ID is required");
        }
        if (!shader.name) {
            errors.push("Shader name is required");
        }
        if (!shader.stage) {
            errors.push("Shader stage is required");
        }
        if (!shader.language) {
            errors.push("Shader language is required");
        }
        if (!shader.source) {
            warnings.push("Shader source is empty");
        }
        if (!shader.entryPoint) {
            warnings.push("Entry point not specified, using default");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    ShaderValidator.prototype.validateSource = function (source, language) {
        var errors = [];
        var warnings = [];
        if (!source || source.trim().length === 0) {
            errors.push("Source code is empty");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    return ShaderValidator;
}());
exports.ShaderValidator = ShaderValidator;
