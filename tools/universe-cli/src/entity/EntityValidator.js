"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityValidator = void 0;
var EntityValidator = /** @class */ (function () {
    function EntityValidator() {
    }
    EntityValidator.prototype.validateHierarchy = function (entity) {
        var errors = [];
        var warnings = [];
        var checkCircular = function (e, visited, path) {
            if (visited.has(e.id)) {
                errors.push("Circular dependency detected: ".concat(path.join(" -> "), " -> ").concat(e.id));
                return true;
            }
            visited.add(e.id);
            path.push(e.id);
            for (var _i = 0, _a = e.children; _i < _a.length; _i++) {
                var child = _a[_i];
                if (checkCircular(child, visited, path)) {
                    return true;
                }
            }
            path.pop();
            visited.delete(e.id);
            return false;
        };
        checkCircular(entity, new Set(), []);
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    EntityValidator.prototype.validateComponents = function (entity) {
        var errors = [];
        var warnings = [];
        for (var _i = 0, _a = entity.components; _i < _a.length; _i++) {
            var component = _a[_i];
            if (!component.id) {
                errors.push("Component missing ID on entity ".concat(entity.id));
            }
            if (!component.type) {
                errors.push("Component missing type on entity ".concat(entity.id));
            }
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    EntityValidator.prototype.validateTransform = function (entity) {
        var errors = [];
        var warnings = [];
        if (!entity.transform) {
            errors.push("Entity ".concat(entity.id, " missing transform"));
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    EntityValidator.prototype.validateTags = function (entity) {
        var errors = [];
        var warnings = [];
        if (!entity.tags || entity.tags.length === 0) {
            warnings.push("Entity ".concat(entity.id, " has no tags"));
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    EntityValidator.prototype.validateEntity = function (entity) {
        var errors = [];
        var warnings = [];
        if (!entity.id) {
            errors.push("Entity ID is required");
        }
        if (!entity.uuid) {
            errors.push("Entity UUID is required");
        }
        if (!entity.name) {
            errors.push("Entity name is required");
        }
        if (!entity.displayName) {
            errors.push("Entity display name is required");
        }
        var hierarchyResult = this.validateHierarchy(entity);
        errors.push.apply(errors, hierarchyResult.errors);
        warnings.push.apply(warnings, hierarchyResult.warnings);
        var componentsResult = this.validateComponents(entity);
        errors.push.apply(errors, componentsResult.errors);
        warnings.push.apply(warnings, componentsResult.warnings);
        var transformResult = this.validateTransform(entity);
        errors.push.apply(errors, transformResult.errors);
        warnings.push.apply(warnings, transformResult.warnings);
        var tagsResult = this.validateTags(entity);
        errors.push.apply(errors, tagsResult.errors);
        warnings.push.apply(warnings, tagsResult.warnings);
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    return EntityValidator;
}());
exports.EntityValidator = EntityValidator;
