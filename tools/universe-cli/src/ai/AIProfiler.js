"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileData = exports.AIProfiler = void 0;
var AIProfiler = /** @class */ (function () {
    function AIProfiler() {
        this.enabled = false;
        this.profiles = new Map();
    }
    AIProfiler.prototype.startProfile = function (name) {
        if (!this.enabled) {
            return;
        }
        var profile = this.profiles.get(name) || new ProfileData(name);
        profile.startTime = Date.now();
        this.profiles.set(name, profile);
    };
    AIProfiler.prototype.endProfile = function (name) {
        if (!this.enabled) {
            return;
        }
        var profile = this.profiles.get(name);
        if (!profile) {
            return;
        }
        var elapsed = Date.now() - profile.startTime;
        profile.totalTime += elapsed;
        profile.callCount++;
        profile.averageTime = profile.totalTime / profile.callCount;
        profile.maxTime = Math.max(profile.maxTime, elapsed);
        profile.minTime = Math.min(profile.minTime, elapsed);
    };
    AIProfiler.prototype.getProfile = function (name) {
        return this.profiles.get(name) || null;
    };
    AIProfiler.prototype.getAllProfiles = function () {
        return Array.from(this.profiles.values());
    };
    AIProfiler.prototype.reset = function () {
        this.profiles.clear();
    };
    AIProfiler.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    AIProfiler.prototype.isEnabled = function () {
        return this.enabled;
    };
    AIProfiler.prototype.clone = function () {
        var clone = new AIProfiler();
        clone.enabled = this.enabled;
        clone.profiles = new Map();
        this.profiles.forEach(function (value, key) {
            clone.profiles.set(key, value.clone());
        });
        return clone;
    };
    return AIProfiler;
}());
exports.AIProfiler = AIProfiler;
var ProfileData = /** @class */ (function () {
    function ProfileData(name) {
        this.name = name;
        this.startTime = 0;
        this.totalTime = 0;
        this.callCount = 0;
        this.averageTime = 0;
        this.maxTime = 0;
        this.minTime = Infinity;
    }
    ProfileData.prototype.clone = function () {
        var clone = new ProfileData(this.name);
        clone.startTime = this.startTime;
        clone.totalTime = this.totalTime;
        clone.callCount = this.callCount;
        clone.averageTime = this.averageTime;
        clone.maxTime = this.maxTime;
        clone.minTime = this.minTime;
        return clone;
    };
    return ProfileData;
}());
exports.ProfileData = ProfileData;
