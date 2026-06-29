"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioFilter = exports.FilterType = void 0;
var AudioEffect_js_1 = require("./AudioEffect.js");
var FilterType;
(function (FilterType) {
    FilterType["LowPass"] = "low_pass";
    FilterType["HighPass"] = "high_pass";
    FilterType["BandPass"] = "band_pass";
    FilterType["Notch"] = "notch";
    FilterType["Peak"] = "peak";
    FilterType["LowShelf"] = "low_shelf";
    FilterType["HighShelf"] = "high_shelf";
})(FilterType || (exports.FilterType = FilterType = {}));
var AudioFilter = /** @class */ (function (_super) {
    __extends(AudioFilter, _super);
    function AudioFilter(filterType) {
        if (filterType === void 0) { filterType = FilterType.LowPass; }
        var _this = _super.call(this, AudioEffect_js_1.EffectType.LowPass) || this;
        _this.filterType = filterType;
        _this.frequency = 1000;
        _this.q = 1;
        _this.gain = 0;
        return _this;
    }
    AudioFilter.prototype.setFilterType = function (type) {
        this.filterType = type;
    };
    AudioFilter.prototype.getFilterType = function () {
        return this.filterType;
    };
    AudioFilter.prototype.setFrequency = function (frequency) {
        this.frequency = Math.max(20, Math.min(20000, frequency));
    };
    AudioFilter.prototype.getFrequency = function () {
        return this.frequency;
    };
    AudioFilter.prototype.setQ = function (q) {
        this.q = Math.max(0.1, Math.min(20, q));
    };
    AudioFilter.prototype.getQ = function () {
        return this.q;
    };
    AudioFilter.prototype.setGain = function (gain) {
        this.gain = Math.max(-40, Math.min(40, gain));
    };
    AudioFilter.prototype.getGain = function () {
        return this.gain;
    };
    AudioFilter.prototype.process = function (input) {
        if (!this.enabled) {
            return input;
        }
        // Filter processing implementation
        return input;
    };
    AudioFilter.prototype.clone = function () {
        var clone = new AudioFilter(this.filterType);
        clone.enabled = this.enabled;
        clone.wet = this.wet;
        clone.dry = this.dry;
        clone.frequency = this.frequency;
        clone.q = this.q;
        clone.gain = this.gain;
        return clone;
    };
    return AudioFilter;
}(AudioEffect_js_1.AudioEffect));
exports.AudioFilter = AudioFilter;
