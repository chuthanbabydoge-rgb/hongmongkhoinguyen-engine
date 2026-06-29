"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioDevice = exports.DeviceType = void 0;
var DeviceType;
(function (DeviceType) {
    DeviceType["Input"] = "input";
    DeviceType["Output"] = "output";
})(DeviceType || (exports.DeviceType = DeviceType = {}));
var AudioDevice = /** @class */ (function () {
    function AudioDevice(id, name, type, sampleRate, channels) {
        if (sampleRate === void 0) { sampleRate = 44100; }
        if (channels === void 0) { channels = 2; }
        this.id = id;
        this.name = name;
        this.type = type;
        this.sampleRate = sampleRate;
        this.channels = channels;
        this.bufferSize = 2048;
        this.enabled = true;
        this.default = false;
    }
    AudioDevice.prototype.setId = function (id) {
        this.id = id;
    };
    AudioDevice.prototype.getId = function () {
        return this.id;
    };
    AudioDevice.prototype.setName = function (name) {
        this.name = name;
    };
    AudioDevice.prototype.getName = function () {
        return this.name;
    };
    AudioDevice.prototype.setType = function (type) {
        this.type = type;
    };
    AudioDevice.prototype.getType = function () {
        return this.type;
    };
    AudioDevice.prototype.setSampleRate = function (sampleRate) {
        this.sampleRate = sampleRate;
    };
    AudioDevice.prototype.getSampleRate = function () {
        return this.sampleRate;
    };
    AudioDevice.prototype.setChannels = function (channels) {
        this.channels = channels;
    };
    AudioDevice.prototype.getChannels = function () {
        return this.channels;
    };
    AudioDevice.prototype.setBufferSize = function (bufferSize) {
        this.bufferSize = bufferSize;
    };
    AudioDevice.prototype.getBufferSize = function () {
        return this.bufferSize;
    };
    AudioDevice.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    AudioDevice.prototype.isEnabled = function () {
        return this.enabled;
    };
    AudioDevice.prototype.setDefault = function (isDefault) {
        this.default = isDefault;
    };
    AudioDevice.prototype.isDefault = function () {
        return this.default;
    };
    AudioDevice.prototype.clone = function () {
        var clone = new AudioDevice(this.id, this.name, this.type, this.sampleRate, this.channels);
        clone.bufferSize = this.bufferSize;
        clone.enabled = this.enabled;
        clone.default = this.default;
        return clone;
    };
    return AudioDevice;
}());
exports.AudioDevice = AudioDevice;
