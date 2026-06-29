"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RendererValidator = void 0;
var RendererValidator = /** @class */ (function () {
    function RendererValidator() {
    }
    RendererValidator.prototype.validateRenderer = function (renderer) {
        var errors = [];
        var warnings = [];
        if (!renderer.id) {
            errors.push("Renderer ID is required");
        }
        if (!renderer.backend) {
            errors.push("Renderer backend is required");
        }
        if (!renderer.initialized) {
            warnings.push("Renderer is not initialized");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    RendererValidator.prototype.validate = function (renderer) {
        return this.validateRenderer(renderer);
    };
    RendererValidator.prototype.validateGraph = function (graph) {
        var errors = [];
        var warnings = [];
        if (graph.hasCycles()) {
            errors.push("Graph contains cycles");
        }
        if (!graph.validate()) {
            errors.push("Graph validation failed");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    RendererValidator.prototype.validateQueue = function (queue) {
        var errors = [];
        var warnings = [];
        if (queue.count() === 0) {
            warnings.push("Queue is empty");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    RendererValidator.prototype.validatePassOrder = function (passIds) {
        var errors = [];
        var warnings = [];
        if (passIds.length === 0) {
            warnings.push("No passes to validate");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    RendererValidator.prototype.validateCurrent = function () {
        return true;
    };
    return RendererValidator;
}());
exports.RendererValidator = RendererValidator;
