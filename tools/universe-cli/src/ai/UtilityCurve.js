"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UtilityCurve = exports.CurveType = void 0;
var CurveType;
(function (CurveType) {
    CurveType["Linear"] = "linear";
    CurveType["Quadratic"] = "quadratic";
    CurveType["Exponential"] = "exponential";
    CurveType["Logarithmic"] = "logarithmic";
    CurveType["Sigmoid"] = "sigmoid";
    CurveType["Custom"] = "custom";
})(CurveType || (exports.CurveType = CurveType = {}));
var UtilityCurve = /** @class */ (function () {
    function UtilityCurve(type, slope, exponent, offset, min, max) {
        if (type === void 0) { type = CurveType.Linear; }
        if (slope === void 0) { slope = 1; }
        if (exponent === void 0) { exponent = 2; }
        if (offset === void 0) { offset = 0; }
        if (min === void 0) { min = 0; }
        if (max === void 0) { max = 1; }
        this.type = type;
        this.slope = slope;
        this.exponent = exponent;
        this.offset = offset;
        this.min = min;
        this.max = max;
    }
    UtilityCurve.prototype.evaluate = function (value) {
        var clampedValue = Math.max(this.min, Math.min(this.max, value));
        var normalizedValue = (clampedValue - this.min) / (this.max - this.min);
        var result;
        switch (this.type) {
            case CurveType.Linear:
                result = this.slope * normalizedValue + this.offset;
                break;
            case CurveType.Quadratic:
                result = this.slope * Math.pow(normalizedValue, this.exponent) + this.offset;
                break;
            case CurveType.Exponential:
                result = this.slope * Math.exp(normalizedValue * this.exponent) + this.offset;
                break;
            case CurveType.Logarithmic:
                result = this.slope * Math.log1p(normalizedValue * this.exponent) + this.offset;
                break;
            case CurveType.Sigmoid:
                result = this.slope * (1 / (1 + Math.exp(-this.exponent * (normalizedValue - 0.5)))) + this.offset;
                break;
            default:
                result = normalizedValue;
        }
        return Math.max(0, Math.min(1, result));
    };
    UtilityCurve.prototype.setType = function (type) {
        this.type = type;
    };
    UtilityCurve.prototype.getType = function () {
        return this.type;
    };
    UtilityCurve.prototype.setSlope = function (slope) {
        this.slope = slope;
    };
    UtilityCurve.prototype.getSlope = function () {
        return this.slope;
    };
    UtilityCurve.prototype.setExponent = function (exponent) {
        this.exponent = exponent;
    };
    UtilityCurve.prototype.getExponent = function () {
        return this.exponent;
    };
    UtilityCurve.prototype.setOffset = function (offset) {
        this.offset = offset;
    };
    UtilityCurve.prototype.getOffset = function () {
        return this.offset;
    };
    UtilityCurve.prototype.setMin = function (min) {
        this.min = min;
    };
    UtilityCurve.prototype.getMin = function () {
        return this.min;
    };
    UtilityCurve.prototype.setMax = function (max) {
        this.max = max;
    };
    UtilityCurve.prototype.getMax = function () {
        return this.max;
    };
    UtilityCurve.prototype.clone = function () {
        return new UtilityCurve(this.type, this.slope, this.exponent, this.offset, this.min, this.max);
    };
    return UtilityCurve;
}());
exports.UtilityCurve = UtilityCurve;
