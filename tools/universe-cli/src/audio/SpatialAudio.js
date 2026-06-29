"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpatialAudio = void 0;
var SpatialAudio = /** @class */ (function () {
    function SpatialAudio() {
        this.enabled = true;
        this.dopplerEnabled = true;
        this.distanceModel = "inverse";
        this.speedOfSound = 343;
    }
    SpatialAudio.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    SpatialAudio.prototype.isEnabled = function () {
        return this.enabled;
    };
    SpatialAudio.prototype.setDopplerEnabled = function (enabled) {
        this.dopplerEnabled = enabled;
    };
    SpatialAudio.prototype.isDopplerEnabled = function () {
        return this.dopplerEnabled;
    };
    SpatialAudio.prototype.setDistanceModel = function (model) {
        this.distanceModel = model;
    };
    SpatialAudio.prototype.getDistanceModel = function () {
        return this.distanceModel;
    };
    SpatialAudio.prototype.setSpeedOfSound = function (speed) {
        this.speedOfSound = speed;
    };
    SpatialAudio.prototype.getSpeedOfSound = function () {
        return this.speedOfSound;
    };
    SpatialAudio.prototype.calculateDistance = function (source, listener) {
        var sPos = source.getPosition();
        var lPos = listener.getPosition();
        var dx = sPos.x - lPos.x;
        var dy = sPos.y - lPos.y;
        var dz = sPos.z - lPos.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    };
    SpatialAudio.prototype.calculateAttenuation = function (distance, minDistance, maxDistance) {
        if (distance < minDistance) {
            return 1.0;
        }
        if (distance > maxDistance) {
            return 0.0;
        }
        switch (this.distanceModel) {
            case "linear":
                return 1 - (distance - minDistance) / (maxDistance - minDistance);
            case "inverse":
                return minDistance / distance;
            case "exponential":
                return Math.pow(distance / minDistance, -1);
            default:
                return 1 - (distance - minDistance) / (maxDistance - minDistance);
        }
    };
    SpatialAudio.prototype.calculateDoppler = function (source, listener) {
        if (!this.dopplerEnabled) {
            return 1.0;
        }
        var sPos = source.getPosition();
        var lPos = listener.getPosition();
        var sVel = source.velocity;
        var lVel = listener.getVelocity();
        var distance = this.calculateDistance(source, listener);
        if (distance === 0) {
            return 1.0;
        }
        var dx = sPos.x - lPos.x;
        var dy = sPos.y - lPos.y;
        var dz = sPos.z - lPos.z;
        var nx = dx / distance;
        var ny = dy / distance;
        var nz = dz / distance;
        var vSource = sVel.x * nx + sVel.y * ny + sVel.z * nz;
        var vListener = lVel.x * nx + lVel.y * ny + lVel.z * nz;
        var dopplerFactor = (this.speedOfSound - vListener) / (this.speedOfSound - vSource);
        return Math.max(0.5, Math.min(2, dopplerFactor));
    };
    SpatialAudio.prototype.calculatePanning = function (source, listener) {
        var sPos = source.getPosition();
        var lPos = listener.getPosition();
        var lForward = listener.getForward();
        var lUp = listener.getUp();
        var dx = sPos.x - lPos.x;
        var dy = sPos.y - lPos.y;
        var dz = sPos.z - lPos.z;
        var rightX = lForward.y * lUp.z - lForward.z * lUp.y;
        var rightY = lForward.z * lUp.x - lForward.x * lUp.z;
        var rightZ = lForward.x * lUp.y - lForward.y * lUp.x;
        var dot = dx * rightX + dy * rightY + dz * rightZ;
        var distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (distance === 0) {
            return { left: 1, right: 1 };
        }
        var pan = dot / distance;
        var left = Math.max(0, 1 - pan);
        var right = Math.max(0, 1 + pan);
        return { left: left, right: right };
    };
    SpatialAudio.prototype.clone = function () {
        var clone = new SpatialAudio();
        clone.enabled = this.enabled;
        clone.dopplerEnabled = this.dopplerEnabled;
        clone.distanceModel = this.distanceModel;
        clone.speedOfSound = this.speedOfSound;
        return clone;
    };
    return SpatialAudio;
}());
exports.SpatialAudio = SpatialAudio;
