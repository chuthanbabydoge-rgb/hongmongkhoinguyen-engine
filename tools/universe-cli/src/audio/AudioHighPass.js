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
exports.AudioHighPass = void 0;
var AudioFilter_js_1 = require("./AudioFilter.js");
var AudioHighPass = /** @class */ (function (_super) {
    __extends(AudioHighPass, _super);
    function AudioHighPass() {
        return _super.call(this, AudioFilter_js_1.FilterType.HighPass) || this;
    }
    AudioHighPass.prototype.setFrequency = function (frequency) {
        _super.prototype.setFrequency.call(this, frequency);
    };
    AudioHighPass.prototype.process = function (input) {
        if (!this.enabled) {
            return input;
        }
        // High pass filter implementation
        return input;
    };
    AudioHighPass.prototype.clone = function () {
        var clone = new AudioHighPass();
        clone.enabled = this.enabled;
        clone.wet = this.wet;
        clone.dry = this.dry;
        clone.frequency = this.frequency;
        clone.q = this.q;
        clone.gain = this.gain;
        return clone;
    };
    return AudioHighPass;
}(AudioFilter_js_1.AudioFilter));
exports.AudioHighPass = AudioHighPass;
