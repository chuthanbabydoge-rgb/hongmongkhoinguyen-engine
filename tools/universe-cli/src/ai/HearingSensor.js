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
exports.HearingSensor = void 0;
var HearingSensor = /** @class */ (function () {
    function HearingSensor(owner, range) {
        if (range === void 0) { range = 15; }
        this.owner = owner;
        this.range = range;
        this.detectedAgents = [];
        this.enabled = true;
    }
    HearingSensor.prototype.update = function (deltaTime) {
        if (!this.enabled) {
            return;
        }
        this.detectedAgents = [];
    };
    HearingSensor.prototype.detect = function (agent, volume) {
        if (volume === void 0) { volume = 1; }
        if (!this.enabled) {
            return false;
        }
        var position = this.owner.getPosition();
        var agentPosition = agent.getPosition();
        var dx = agentPosition.x - position.x;
        var dy = agentPosition.y - position.y;
        var dz = agentPosition.z - position.z;
        var distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var effectiveRange = this.range * volume;
        if (distance > effectiveRange) {
            return false;
        }
        this.detectedAgents.push(agent);
        return true;
    };
    HearingSensor.prototype.getDetectedAgents = function () {
        return __spreadArray([], this.detectedAgents, true);
    };
    HearingSensor.prototype.setRange = function (range) {
        this.range = Math.max(0, range);
    };
    HearingSensor.prototype.getRange = function () {
        return this.range;
    };
    HearingSensor.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    HearingSensor.prototype.isEnabled = function () {
        return this.enabled;
    };
    HearingSensor.prototype.clone = function () {
        var clone = new HearingSensor(this.owner, this.range);
        clone.detectedAgents = __spreadArray([], this.detectedAgents, true);
        clone.enabled = this.enabled;
        return clone;
    };
    return HearingSensor;
}());
exports.HearingSensor = HearingSensor;
