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
exports.AudioDSP = void 0;
var AudioDSP = /** @class */ (function () {
    function AudioDSP(sampleRate) {
        if (sampleRate === void 0) { sampleRate = 44100; }
        this.effects = [];
        this.sampleRate = sampleRate;
    }
    AudioDSP.prototype.addEffect = function (effect) {
        this.effects.push(effect);
    };
    AudioDSP.prototype.removeEffect = function (index) {
        this.effects.splice(index, 1);
    };
    AudioDSP.prototype.getEffects = function () {
        return __spreadArray([], this.effects, true);
    };
    AudioDSP.prototype.process = function (input) {
        var output = input;
        for (var _i = 0, _a = this.effects; _i < _a.length; _i++) {
            var effect = _a[_i];
            if (effect.isEnabled()) {
                output = effect.process(output);
            }
        }
        return output;
    };
    AudioDSP.prototype.setSampleRate = function (sampleRate) {
        this.sampleRate = sampleRate;
    };
    AudioDSP.prototype.getSampleRate = function () {
        return this.sampleRate;
    };
    AudioDSP.prototype.clear = function () {
        this.effects = [];
    };
    AudioDSP.prototype.clone = function () {
        var clone = new AudioDSP(this.sampleRate);
        clone.effects = this.effects.map(function (e) { return e.clone(); });
        return clone;
    };
    return AudioDSP;
}());
exports.AudioDSP = AudioDSP;
