"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialValidator = void 0;
var MaterialValidator = /** @class */ (function () {
    function MaterialValidator() {
    }
    MaterialValidator.prototype.validate = function (material) {
        var errors = [];
        var warnings = [];
        if (!material.id) {
            errors.push("Material ID is required");
        }
        if (!material.name) {
            errors.push("Material name is required");
        }
        if (!material.type) {
            errors.push("Material type is required");
        }
        if (!material.shader) {
            errors.push("Material shader is required");
        }
        if (!material.parameters) {
            warnings.push("Material parameters are missing");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    MaterialValidator.prototype.validateParameters = function (parameters) {
        var errors = [];
        var warnings = [];
        if (typeof parameters !== "object") {
            errors.push("Parameters must be an object");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    return MaterialValidator;
}());
exports.MaterialValidator = MaterialValidator;
