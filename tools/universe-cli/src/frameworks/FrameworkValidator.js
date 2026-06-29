"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkValidator = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var FrameworkValidator = /** @class */ (function () {
    function FrameworkValidator(frameworkRegistry, moduleRegistry) {
        this.frameworkRegistry = frameworkRegistry;
        this.moduleRegistry = moduleRegistry;
        this.rules = [];
        this.registerDefaultRules();
    }
    FrameworkValidator.prototype.registerDefaultRules = function () {
        var _this = this;
        this.rules.push({
            name: "framework-exists",
            validate: function (framework) { return ({
                valid: true,
                errors: [],
                warnings: []
            }); }
        });
        this.rules.push({
            name: "framework-installed",
            validate: function (framework, projectRoot) {
                var installed = framework.validate(projectRoot);
                return {
                    valid: installed,
                    errors: installed ? [] : ["Framework ".concat(framework.id, " is not installed")],
                    warnings: []
                };
            }
        });
        this.rules.push({
            name: "modules-installed",
            validate: function (framework, projectRoot) {
                var _a;
                var manifestPath = node_path_1.default.join(projectRoot, "hongmeng.json");
                if (!node_fs_1.default.existsSync(manifestPath)) {
                    return {
                        valid: false,
                        errors: ["Project manifest not found"],
                        warnings: []
                    };
                }
                var manifest = JSON.parse(node_fs_1.default.readFileSync(manifestPath, "utf8"));
                var installedModules = new Set(((_a = manifest.modules) !== null && _a !== void 0 ? _a : []));
                var missingModules = framework.modules.filter(function (m) { return !installedModules.has(m); });
                return {
                    valid: missingModules.length === 0,
                    errors: missingModules.map(function (m) { return "Module not installed: ".concat(m); }),
                    warnings: []
                };
            }
        });
        this.rules.push({
            name: "dependencies-available",
            validate: function (framework) {
                var missingDeps = framework.dependencies.filter(function (d) { return !_this.frameworkRegistry.has(d); });
                return {
                    valid: missingDeps.length === 0,
                    errors: missingDeps.map(function (d) { return "Framework dependency not available: ".concat(d); }),
                    warnings: []
                };
            }
        });
        this.rules.push({
            name: "modules-available",
            validate: function (framework) {
                var missingModules = framework.modules.filter(function (m) { return !_this.moduleRegistry.has(m); });
                return {
                    valid: missingModules.length === 0,
                    errors: missingModules.map(function (m) { return "Module not available: ".concat(m); }),
                    warnings: []
                };
            }
        });
    };
    FrameworkValidator.prototype.addRule = function (rule) {
        this.rules.push(rule);
    };
    FrameworkValidator.prototype.removeRule = function (ruleName) {
        this.rules = this.rules.filter(function (r) { return r.name !== ruleName; });
    };
    FrameworkValidator.prototype.validate = function (frameworkId, projectRoot) {
        var framework = this.frameworkRegistry.find(frameworkId);
        if (!framework) {
            return {
                valid: false,
                errors: ["Framework not found: ".concat(frameworkId)],
                warnings: []
            };
        }
        var allErrors = [];
        var allWarnings = [];
        for (var _i = 0, _a = this.rules; _i < _a.length; _i++) {
            var rule = _a[_i];
            var result = rule.validate(framework, projectRoot);
            allErrors.push.apply(allErrors, result.errors);
            allWarnings.push.apply(allWarnings, result.warnings);
        }
        return {
            valid: allErrors.length === 0,
            errors: allErrors,
            warnings: allWarnings
        };
    };
    FrameworkValidator.prototype.validateAll = function (projectRoot) {
        var results = new Map();
        var frameworks = this.frameworkRegistry.list();
        for (var _i = 0, frameworks_1 = frameworks; _i < frameworks_1.length; _i++) {
            var framework = frameworks_1[_i];
            results.set(framework.id, this.validate(framework.id, projectRoot));
        }
        return results;
    };
    FrameworkValidator.prototype.getRules = function () {
        return this.rules.map(function (r) { return r.name; });
    };
    return FrameworkValidator;
}());
exports.FrameworkValidator = FrameworkValidator;
