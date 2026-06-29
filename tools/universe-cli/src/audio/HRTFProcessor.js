"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HRTFProcessor = void 0;
var HRTFProcessor = /** @class */ (function () {
    function HRTFProcessor(sampleRate) {
        if (sampleRate === void 0) { sampleRate = 44100; }
        this.enabled = true;
        this.sampleRate = sampleRate;
        this.impulseResponses = new Map();
    }
    HRTFProcessor.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    HRTFProcessor.prototype.isEnabled = function () {
        return this.enabled;
    };
    HRTFProcessor.prototype.setSampleRate = function (sampleRate) {
        this.sampleRate = sampleRate;
    };
    HRTFProcessor.prototype.getSampleRate = function () {
        return this.sampleRate;
    };
    HRTFProcessor.prototype.loadImpulseResponse = function (azimuth, elevation, data) {
        var key = "".concat(azimuth, "_").concat(elevation);
        this.impulseResponses.set(key, data);
    };
    HRTFProcessor.prototype.getImpulseResponse = function (azimuth, elevation) {
        var key = "".concat(azimuth, "_").concat(elevation);
        return this.impulseResponses.get(key);
    };
    HRTFProcessor.prototype.calculateAzimuth = function (sourcePosition, listener) {
        var lPos = listener.getPosition();
        var lForward = listener.getForward();
        var lUp = listener.getUp();
        var dx = sourcePosition.x - lPos.x;
        var dy = sourcePosition.y - lPos.y;
        var dz = sourcePosition.z - lPos.z;
        var rightX = lForward.y * lUp.z - lForward.z * lUp.y;
        var rightY = lForward.z * lUp.x - lForward.x * lUp.z;
        var rightZ = lForward.x * lUp.y - lForward.y * lUp.x;
        var forwardDot = dx * lForward.x + dy * lForward.y + dz * lForward.z;
        var rightDot = dx * rightX + dy * rightY + dz * rightZ;
        var azimuth = Math.atan2(rightDot, forwardDot) * (180 / Math.PI);
        return azimuth;
    };
    HRTFProcessor.prototype.calculateElevation = function (sourcePosition, listener) {
        var lPos = listener.getPosition();
        var lUp = listener.getUp();
        var dx = sourcePosition.x - lPos.x;
        var dy = sourcePosition.y - lPos.y;
        var dz = sourcePosition.z - lPos.z;
        var distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (distance === 0) {
            return 0;
        }
        var upDot = dx * lUp.x + dy * lUp.y + dz * lUp.z;
        var elevation = Math.asin(upDot / distance) * (180 / Math.PI);
        return elevation;
    };
    HRTFProcessor.prototype.process = function (input, azimuth, elevation) {
        if (!this.enabled) {
            return input;
        }
        var ir = this.getImpulseResponse(azimuth, elevation);
        if (!ir) {
            return input;
        }
        // Convolve input with impulse response
        return input;
    };
    HRTFProcessor.prototype.clone = function () {
        var clone = new HRTFProcessor(this.sampleRate);
        clone.enabled = this.enabled;
        clone.impulseResponses = new Map(this.impulseResponses);
        return clone;
    };
    return HRTFProcessor;
}());
exports.HRTFProcessor = HRTFProcessor;
