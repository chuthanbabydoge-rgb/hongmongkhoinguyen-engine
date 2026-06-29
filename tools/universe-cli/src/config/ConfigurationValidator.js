"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigurationValidator = void 0;
var ConfigurationValidator = /** @class */ (function () {
    function ConfigurationValidator() {
    }
    ConfigurationValidator.prototype.validate = function (data, schema) {
        var errors = [];
        for (var _i = 0, _a = Object.entries(schema); _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], property = _b[1];
            var value = data[key];
            if (property.required && value === undefined) {
                errors.push("Required field '".concat(key, "' is missing"));
                continue;
            }
            if (value === undefined && property.default !== undefined) {
                data[key] = property.default;
                continue;
            }
            if (value !== undefined) {
                var typeError = this.validateType(key, value, property);
                if (typeError) {
                    errors.push(typeError);
                }
                var enumError = this.validateEnum(key, value, property);
                if (enumError) {
                    errors.push(enumError);
                }
                var patternError = this.validatePattern(key, value, property);
                if (patternError) {
                    errors.push(patternError);
                }
                var customError = this.validateCustom(key, value, property);
                if (customError) {
                    errors.push(customError);
                }
            }
        }
        return { valid: errors.length === 0, errors: errors };
    };
    ConfigurationValidator.prototype.validateType = function (key, value, property) {
        if (property.type === "any")
            return null;
        var actualType = Array.isArray(value) ? "array" : typeof value;
        if (actualType !== property.type) {
            return "Field '".concat(key, "' must be of type '").concat(property.type, "', got '").concat(actualType, "'");
        }
        return null;
    };
    ConfigurationValidator.prototype.validateEnum = function (key, value, property) {
        if (property.enum && !property.enum.includes(value)) {
            return "Field '".concat(key, "' must be one of: ").concat(property.enum.join(", "));
        }
        return null;
    };
    ConfigurationValidator.prototype.validatePattern = function (key, value, property) {
        if (property.pattern && typeof value === "string" && !property.pattern.test(value)) {
            return "Field '".concat(key, "' does not match the required pattern");
        }
        return null;
    };
    ConfigurationValidator.prototype.validateCustom = function (key, value, property) {
        if (property.validator) {
            var result = property.validator(value);
            if (result === false) {
                return "Field '".concat(key, "' failed custom validation");
            }
            if (typeof result === "string") {
                return "Field '".concat(key, "': ").concat(result);
            }
        }
        return null;
    };
    return ConfigurationValidator;
}());
exports.ConfigurationValidator = ConfigurationValidator;
