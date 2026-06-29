"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PerceptionSystem = void 0;
var PerceptionSystem = /** @class */ (function () {
    function PerceptionSystem(owner) {
        this.owner = owner;
        this.visionSensor = null;
        this.hearingSensor = null;
        this.memorySensor = null;
        this.enabled = true;
    }
    PerceptionSystem.prototype.setVisionSensor = function (sensor) {
        this.visionSensor = sensor;
    };
    PerceptionSystem.prototype.getVisionSensor = function () {
        return this.visionSensor;
    };
    PerceptionSystem.prototype.setHearingSensor = function (sensor) {
        this.hearingSensor = sensor;
    };
    PerceptionSystem.prototype.getHearingSensor = function () {
        return this.hearingSensor;
    };
    PerceptionSystem.prototype.setMemorySensor = function (sensor) {
        this.memorySensor = sensor;
    };
    PerceptionSystem.prototype.getMemorySensor = function () {
        return this.memorySensor;
    };
    PerceptionSystem.prototype.update = function (deltaTime) {
        if (!this.enabled) {
            return;
        }
        if (this.visionSensor) {
            this.visionSensor.update(deltaTime);
        }
        if (this.hearingSensor) {
            this.hearingSensor.update(deltaTime);
        }
        if (this.memorySensor) {
            this.memorySensor.update(deltaTime);
        }
    };
    PerceptionSystem.prototype.getVisibleAgents = function () {
        return this.visionSensor ? this.visionSensor.getDetectedAgents() : [];
    };
    PerceptionSystem.prototype.getAudibleAgents = function () {
        return this.hearingSensor ? this.hearingSensor.getDetectedAgents() : [];
    };
    PerceptionSystem.prototype.getRememberedAgents = function () {
        return this.memorySensor ? this.memorySensor.getRememberedAgents() : [];
    };
    PerceptionSystem.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    PerceptionSystem.prototype.isEnabled = function () {
        return this.enabled;
    };
    PerceptionSystem.prototype.clone = function () {
        var clone = new PerceptionSystem(this.owner);
        clone.visionSensor = this.visionSensor ? this.visionSensor.clone() : null;
        clone.hearingSensor = this.hearingSensor ? this.hearingSensor.clone() : null;
        clone.memorySensor = this.memorySensor ? this.memorySensor.clone() : null;
        clone.enabled = this.enabled;
        return clone;
    };
    return PerceptionSystem;
}());
exports.PerceptionSystem = PerceptionSystem;
