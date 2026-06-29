"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderDiagnostics = void 0;
var ShaderDiagnostics = /** @class */ (function () {
    function ShaderDiagnostics() {
        this.reports = new Map();
    }
    ShaderDiagnostics.prototype.analyze = function (shaderId, source) {
        var errors = [];
        var warnings = [];
        var info = [];
        var lines = source.split("\n");
        for (var i = 0; i < lines.length; i++) {
            var line = lines[i];
            // Check for common GLSL errors
            if (line.includes("undefined")) {
                errors.push({
                    line: i + 1,
                    column: 0,
                    message: "Undefined variable detected",
                    severity: "error",
                    code: "UNDEF_VAR"
                });
            }
            if (line.includes("precision") && !line.includes("highp") && !line.includes("mediump") && !line.includes("lowp")) {
                warnings.push({
                    line: i + 1,
                    column: 0,
                    message: "Precision qualifier missing",
                    severity: "warning",
                    code: "MISSING_PRECISION"
                });
            }
            if (line.includes("gl_Position") && !line.includes("vec4")) {
                errors.push({
                    line: i + 1,
                    column: 0,
                    message: "gl_Position must be vec4",
                    severity: "error",
                    code: "INVALID_GL_POSITION"
                });
            }
        }
        var report = {
            shaderId: shaderId,
            source: source,
            errors: errors,
            warnings: warnings,
            info: info,
            success: errors.length === 0
        };
        this.reports.set(shaderId, report);
        return report;
    };
    ShaderDiagnostics.prototype.getReport = function (shaderId) {
        return this.reports.get(shaderId);
    };
    ShaderDiagnostics.prototype.clearReport = function (shaderId) {
        this.reports.delete(shaderId);
    };
    ShaderDiagnostics.prototype.clearAll = function () {
        this.reports.clear();
    };
    ShaderDiagnostics.prototype.formatError = function (error) {
        var severity = error.severity.toUpperCase();
        return "[".concat(severity, "] Line ").concat(error.line, ", Column ").concat(error.column, ": ").concat(error.message).concat(error.code ? " (".concat(error.code, ")") : "");
    };
    ShaderDiagnostics.prototype.formatReport = function (report) {
        var lines = [];
        lines.push("Shader: ".concat(report.shaderId));
        lines.push("Success: ".concat(report.success));
        if (report.errors.length > 0) {
            lines.push("Errors (".concat(report.errors.length, "):"));
            for (var _i = 0, _a = report.errors; _i < _a.length; _i++) {
                var error = _a[_i];
                lines.push("  ".concat(this.formatError(error)));
            }
        }
        if (report.warnings.length > 0) {
            lines.push("Warnings (".concat(report.warnings.length, "):"));
            for (var _b = 0, _c = report.warnings; _b < _c.length; _b++) {
                var warning = _c[_b];
                lines.push("  ".concat(this.formatError(warning)));
            }
        }
        if (report.info.length > 0) {
            lines.push("Info (".concat(report.info.length, "):"));
            for (var _d = 0, _e = report.info; _d < _e.length; _d++) {
                var info = _e[_d];
                lines.push("  ".concat(this.formatError(info)));
            }
        }
        return lines;
    };
    return ShaderDiagnostics;
}());
exports.ShaderDiagnostics = ShaderDiagnostics;
