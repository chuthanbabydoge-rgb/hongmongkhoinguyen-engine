"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioValidator = exports.ValidationSeverity = void 0;
var ValidationSeverity;
(function (ValidationSeverity) {
    ValidationSeverity["Error"] = "error";
    ValidationSeverity["Warning"] = "warning";
    ValidationSeverity["Info"] = "info";
})(ValidationSeverity || (exports.ValidationSeverity = ValidationSeverity = {}));
var AudioValidator = /** @class */ (function () {
    function AudioValidator() {
        this.errors = [];
    }
    AudioValidator.prototype.validateClip = function (clip) {
        this.errors = [];
        if (!clip.id || clip.id.length === 0) {
            this.addError("Clip ID is empty", ValidationSeverity.Error);
        }
        if (!clip.name || clip.name.length === 0) {
            this.addError("Clip name is empty", ValidationSeverity.Warning);
        }
        if (clip.duration <= 0) {
            this.addError("Clip duration must be positive", ValidationSeverity.Error);
        }
        if (clip.sampleRate <= 0) {
            this.addError("Sample rate must be positive", ValidationSeverity.Error);
        }
        if (clip.channels < 1 || clip.channels > 8) {
            this.addError("Invalid channel count", ValidationSeverity.Warning);
        }
        if (!clip.isLoaded()) {
            this.addError("Clip is not loaded", ValidationSeverity.Warning);
        }
        return {
            isValid: this.errors.filter(function (e) { return e.severity === ValidationSeverity.Error; }).length === 0,
            errors: __spreadArray([], this.errors, true)
        };
    };
    AudioValidator.prototype.validateSpatial = function (spatial) {
        this.errors = [];
        if (spatial.getSpeedOfSound() <= 0) {
            this.addError("Speed of sound must be positive", ValidationSeverity.Error);
        }
        var validModels = ["linear", "inverse", "exponential"];
        if (!validModels.includes(spatial.getDistanceModel())) {
            this.addError("Invalid distance model", ValidationSeverity.Warning);
        }
        return {
            isValid: this.errors.filter(function (e) { return e.severity === ValidationSeverity.Error; }).length === 0,
            errors: __spreadArray([], this.errors, true)
        };
    };
    AudioValidator.prototype.addError = function (message, severity) {
        this.errors.push({
            message: message,
            severity: severity,
            timestamp: Date.now()
        });
    };
    AudioValidator.prototype.getErrors = function () {
        return __spreadArray([], this.errors, true);
    };
    AudioValidator.prototype.clearErrors = function () {
        this.errors = [];
    };
    AudioValidator.prototype.clone = function () {
        return new AudioValidator();
    };
    return AudioValidator;
}());
exports.AudioValidator = AudioValidator;
