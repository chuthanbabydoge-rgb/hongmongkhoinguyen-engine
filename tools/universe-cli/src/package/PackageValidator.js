"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackageValidator = void 0;
var PackageValidator = /** @class */ (function () {
    function PackageValidator() {
    }
    PackageValidator.prototype.validateManifest = function (manifest) {
        var errors = [];
        var warnings = [];
        if (!manifest.name) {
            errors.push("Package name is required");
        }
        else if (!this.isValidPackageName(manifest.name)) {
            errors.push("Invalid package name: ".concat(manifest.name));
        }
        if (!manifest.version) {
            errors.push("Package version is required");
        }
        else if (!this.isValidVersion(manifest.version)) {
            errors.push("Invalid version format: ".concat(manifest.version));
        }
        if (!manifest.type) {
            errors.push("Package type is required");
        }
        if (!manifest.description) {
            warnings.push("Package description is recommended");
        }
        if (!manifest.author) {
            warnings.push("Package author is recommended");
        }
        if (!manifest.license) {
            warnings.push("Package license is recommended");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    PackageValidator.prototype.isValidPackageName = function (name) {
        return /^@[a-z0-9-]+\/[a-z0-9-]+$|^[a-z0-9-]+$/.test(name);
    };
    PackageValidator.prototype.isValidVersion = function (version) {
        return /^\d+\.\d+\.\d+(-.+)?$/.test(version);
    };
    PackageValidator.prototype.validateDependencies = function (manifest) {
        var errors = [];
        var warnings = [];
        var allDeps = __assign(__assign(__assign(__assign({}, manifest.dependencies), manifest.devDependencies), manifest.peerDependencies), manifest.optionalDependencies);
        for (var _i = 0, _a = Object.entries(allDeps); _i < _a.length; _i++) {
            var _b = _a[_i], name_1 = _b[0], version = _b[1];
            if (!this.isValidPackageName(name_1)) {
                errors.push("Invalid dependency name: ".concat(name_1));
            }
            else if (!this.isValidVersionRange(version)) {
                errors.push("Invalid version range for ".concat(name_1, ": ").concat(version));
            }
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    PackageValidator.prototype.isValidVersionRange = function (range) {
        return /^[\^~<>]=?\d+\.\d+\.\d+(-.+)?$|^\d+\.\d+\.\d+(-.+)?$/.test(range);
    };
    return PackageValidator;
}());
exports.PackageValidator = PackageValidator;
