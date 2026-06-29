"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateValidator = void 0;
var TemplateValidator = /** @class */ (function () {
    function TemplateValidator() {
    }
    TemplateValidator.prototype.validateTemplate = function (template) {
        var errors = [];
        var warnings = [];
        if (!template.id) {
            errors.push("Template ID is required");
        }
        if (!template.name) {
            errors.push("Template name is required");
        }
        if (!template.description) {
            warnings.push("Template description is recommended");
        }
        if (!template.version) {
            errors.push("Template version is required");
        }
        if (!template.author) {
            errors.push("Template author is required");
        }
        if (!template.category) {
            errors.push("Template category is required");
        }
        if (typeof template.create !== "function") {
            errors.push("Template create method is required");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    TemplateValidator.prototype.validateManifest = function (manifest) {
        var errors = [];
        var warnings = [];
        if (!manifest || typeof manifest !== "object") {
            errors.push("Manifest must be an object");
            return { valid: false, errors: errors, warnings: warnings };
        }
        var m = manifest;
        if (!m.name) {
            errors.push("Manifest name is required");
        }
        if (!m.displayName) {
            warnings.push("Manifest display name is recommended");
        }
        if (!m.version) {
            errors.push("Manifest version is required");
        }
        if (!m.type) {
            errors.push("Manifest type is required");
        }
        if (!m.framework) {
            errors.push("Manifest framework is required");
        }
        if (!m.engine) {
            errors.push("Manifest engine version is required");
        }
        if (!m.author) {
            errors.push("Manifest author is required");
        }
        if (!m.description) {
            warnings.push("Manifest description is recommended");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    return TemplateValidator;
}());
exports.TemplateValidator = TemplateValidator;
