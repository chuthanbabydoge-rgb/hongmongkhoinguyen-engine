"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneValidator = void 0;
var SceneValidator = /** @class */ (function () {
    function SceneValidator() {
    }
    SceneValidator.prototype.validateHierarchy = function (rootNode) {
        var errors = [];
        var warnings = [];
        var checkCircular = function (node, visited, path) {
            if (visited.has(node.id)) {
                errors.push("Circular dependency detected: ".concat(path.join(" -> "), " -> ").concat(node.id));
                return true;
            }
            visited.add(node.id);
            path.push(node.id);
            for (var _i = 0, _a = node.children; _i < _a.length; _i++) {
                var child = _a[_i];
                if (checkCircular(child, visited, path)) {
                    return true;
                }
            }
            path.pop();
            visited.delete(node.id);
            return false;
        };
        checkCircular(rootNode, new Set(), []);
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    SceneValidator.prototype.validateComponents = function (node) {
        var errors = [];
        var warnings = [];
        for (var _i = 0, _a = node.components; _i < _a.length; _i++) {
            var component = _a[_i];
            if (!component.id) {
                errors.push("Component missing ID on node ".concat(node.id));
            }
            if (!component.type) {
                errors.push("Component missing type on node ".concat(node.id));
            }
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    SceneValidator.prototype.validateTransform = function (node) {
        var errors = [];
        var warnings = [];
        if (!node.transform) {
            errors.push("Node ".concat(node.id, " missing transform"));
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    SceneValidator.prototype.validateAssets = function (scene) {
        var errors = [];
        var warnings = [];
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    SceneValidator.prototype.validateDependency = function (scene) {
        var errors = [];
        var warnings = [];
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    SceneValidator.prototype.validatePrefab = function (scene) {
        var errors = [];
        var warnings = [];
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    SceneValidator.prototype.validateScene = function (scene) {
        var errors = [];
        var warnings = [];
        if (!scene.id) {
            errors.push("Scene ID is required");
        }
        if (!scene.name) {
            errors.push("Scene name is required");
        }
        if (!scene.rootNode) {
            errors.push("Scene root node is required");
        }
        var hierarchyResult = this.validateHierarchy(scene.rootNode);
        errors.push.apply(errors, hierarchyResult.errors);
        warnings.push.apply(warnings, hierarchyResult.warnings);
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    return SceneValidator;
}());
exports.SceneValidator = SceneValidator;
