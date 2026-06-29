"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectValidator = void 0;
var ProjectValidator = /** @class */ (function () {
    function ProjectValidator() {
    }
    ProjectValidator.prototype.validateProject = function (project) {
        var errors = [];
        var warnings = [];
        if (!project.id) {
            errors.push("Project ID is required");
        }
        if (!project.name) {
            errors.push("Project name is required");
        }
        if (!project.displayName) {
            warnings.push("Project display name is recommended");
        }
        if (!project.version) {
            errors.push("Project version is required");
        }
        if (!project.framework) {
            errors.push("Project framework is required");
        }
        if (!project.engine) {
            errors.push("Engine version requirement is required");
        }
        if (!project.workspace) {
            errors.push("Project workspace is required");
        }
        if (!project.runtime) {
            errors.push("Project runtime is required");
        }
        if (!project.path) {
            errors.push("Project path is required");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    ProjectValidator.prototype.validateManifest = function (manifest) {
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
        if (!m.framework) {
            errors.push("Manifest framework is required");
        }
        if (!m.engine) {
            errors.push("Manifest engine version is required");
        }
        if (!m.workspace) {
            errors.push("Manifest workspace is required");
        }
        if (!m.runtime) {
            errors.push("Manifest runtime is required");
        }
        if (!m.assets) {
            errors.push("Manifest assets directory is required");
        }
        if (!m.build) {
            errors.push("Manifest build directory is required");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    return ProjectValidator;
}());
exports.ProjectValidator = ProjectValidator;
