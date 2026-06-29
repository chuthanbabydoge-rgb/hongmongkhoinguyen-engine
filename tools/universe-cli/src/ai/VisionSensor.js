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
exports.VisionSensor = void 0;
var VisionSensor = /** @class */ (function () {
    function VisionSensor(owner, range, fieldOfView) {
        if (range === void 0) { range = 10; }
        if (fieldOfView === void 0) { fieldOfView = 90; }
        this.owner = owner;
        this.range = range;
        this.fieldOfView = fieldOfView;
        this.detectedAgents = [];
        this.enabled = true;
    }
    VisionSensor.prototype.update = function (deltaTime) {
        if (!this.enabled) {
            return;
        }
        this.detectedAgents = [];
    };
    VisionSensor.prototype.detect = function (agent) {
        if (!this.enabled) {
            return false;
        }
        var position = this.owner.getPosition();
        var agentPosition = agent.getPosition();
        var ownerRotation = this.owner.getRotation();
        var dx = agentPosition.x - position.x;
        var dy = agentPosition.y - position.y;
        var dz = agentPosition.z - position.z;
        var distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (distance > this.range) {
            return false;
        }
        var direction = { x: dx, y: dy, z: dz };
        var length = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
        var normalizedDirection = {
            x: direction.x / length,
            y: direction.y / length,
            z: direction.z / length
        };
        var forward = {
            x: Math.sin(ownerRotation.y),
            y: 0,
            z: Math.cos(ownerRotation.y)
        };
        var dot = normalizedDirection.x * forward.x + normalizedDirection.y * forward.y + normalizedDirection.z * forward.z;
        var angle = Math.acos(Math.max(-1, Math.min(1, dot))) * (180 / Math.PI);
        if (angle > this.fieldOfView / 2) {
            return false;
        }
        this.detectedAgents.push(agent);
        return true;
    };
    VisionSensor.prototype.getDetectedAgents = function () {
        return __spreadArray([], this.detectedAgents, true);
    };
    VisionSensor.prototype.setRange = function (range) {
        this.range = Math.max(0, range);
    };
    VisionSensor.prototype.getRange = function () {
        return this.range;
    };
    VisionSensor.prototype.setFieldOfView = function (fov) {
        this.fieldOfView = Math.max(0, Math.min(360, fov));
    };
    VisionSensor.prototype.getFieldOfView = function () {
        return this.fieldOfView;
    };
    VisionSensor.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    VisionSensor.prototype.isEnabled = function () {
        return this.enabled;
    };
    VisionSensor.prototype.clone = function () {
        var clone = new VisionSensor(this.owner, this.range, this.fieldOfView);
        clone.detectedAgents = __spreadArray([], this.detectedAgents, true);
        clone.enabled = this.enabled;
        return clone;
    };
    return VisionSensor;
}());
exports.VisionSensor = VisionSensor;
