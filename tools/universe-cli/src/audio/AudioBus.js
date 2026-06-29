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
exports.AudioBus = void 0;
var AudioBus = /** @class */ (function () {
    function AudioBus(id, name) {
        this.id = id;
        this.name = name;
        this.volume = 1.0;
        this.mute = false;
        this.solo = false;
        this.effects = [];
        this.sends = new Map();
    }
    AudioBus.prototype.setVolume = function (volume) {
        this.volume = Math.max(0, Math.min(1, volume));
    };
    AudioBus.prototype.getVolume = function () {
        return this.mute ? 0 : this.volume;
    };
    AudioBus.prototype.setMute = function (mute) {
        this.mute = mute;
    };
    AudioBus.prototype.isMuted = function () {
        return this.mute;
    };
    AudioBus.prototype.setSolo = function (solo) {
        this.solo = solo;
    };
    AudioBus.prototype.isSolo = function () {
        return this.solo;
    };
    AudioBus.prototype.addEffect = function (effect) {
        this.effects.push(effect);
    };
    AudioBus.prototype.removeEffect = function (index) {
        this.effects.splice(index, 1);
    };
    AudioBus.prototype.getEffects = function () {
        return __spreadArray([], this.effects, true);
    };
    AudioBus.prototype.addSend = function (busId, amount) {
        this.sends.set(busId, Math.max(0, Math.min(1, amount)));
    };
    AudioBus.prototype.removeSend = function (busId) {
        this.sends.delete(busId);
    };
    AudioBus.prototype.getSend = function (busId) {
        return this.sends.get(busId);
    };
    AudioBus.prototype.getAllSends = function () {
        return new Map(this.sends);
    };
    AudioBus.prototype.update = function (deltaTime) {
        for (var _i = 0, _a = this.effects; _i < _a.length; _i++) {
            var effect = _a[_i];
            effect.update(deltaTime);
        }
    };
    AudioBus.prototype.clone = function () {
        var clone = new AudioBus(this.id, this.name);
        clone.volume = this.volume;
        clone.mute = this.mute;
        clone.solo = this.solo;
        clone.effects = this.effects.map(function (e) { return e.clone(); });
        clone.sends = new Map(this.sends);
        return clone;
    };
    return AudioBus;
}());
exports.AudioBus = AudioBus;
