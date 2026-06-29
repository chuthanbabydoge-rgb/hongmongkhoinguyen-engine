"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldValidator = void 0;
var WorldValidator = /** @class */ (function () {
    function WorldValidator() {
    }
    WorldValidator.prototype.validateStreaming = function (world) {
        var errors = [];
        var warnings = [];
        if (!world.settings.streamingEnabled) {
            warnings.push("Streaming is disabled");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    WorldValidator.prototype.validatePartition = function (world) {
        var errors = [];
        var warnings = [];
        if (world.regions.length === 0) {
            warnings.push("No regions defined");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    WorldValidator.prototype.validateLOD = function (world) {
        var errors = [];
        var warnings = [];
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    WorldValidator.prototype.validateTerrain = function (world) {
        var errors = [];
        var warnings = [];
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    WorldValidator.prototype.validateNavigation = function (world) {
        var errors = [];
        var warnings = [];
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    WorldValidator.prototype.validateDependency = function (world) {
        var errors = [];
        var warnings = [];
        for (var _i = 0, _a = world.scenes; _i < _a.length; _i++) {
            var sceneId = _a[_i];
            if (!sceneId) {
                errors.push("Invalid scene reference");
            }
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    WorldValidator.prototype.validateScene = function (world) {
        var errors = [];
        var warnings = [];
        if (world.scenes.length === 0) {
            warnings.push("No scenes in world");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    WorldValidator.prototype.validateWorld = function (world) {
        var errors = [];
        var warnings = [];
        if (!world.id) {
            errors.push("World ID is required");
        }
        if (!world.name) {
            errors.push("World name is required");
        }
        if (!world.displayName) {
            errors.push("World display name is required");
        }
        var streamingResult = this.validateStreaming(world);
        errors.push.apply(errors, streamingResult.errors);
        warnings.push.apply(warnings, streamingResult.warnings);
        var partitionResult = this.validatePartition(world);
        errors.push.apply(errors, partitionResult.errors);
        warnings.push.apply(warnings, partitionResult.warnings);
        var dependencyResult = this.validateDependency(world);
        errors.push.apply(errors, dependencyResult.errors);
        warnings.push.apply(warnings, dependencyResult.warnings);
        var sceneResult = this.validateScene(world);
        errors.push.apply(errors, sceneResult.errors);
        warnings.push.apply(warnings, sceneResult.warnings);
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    return WorldValidator;
}());
exports.WorldValidator = WorldValidator;
