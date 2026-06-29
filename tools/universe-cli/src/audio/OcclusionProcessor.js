"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OcclusionProcessor = void 0;
var OcclusionProcessor = /** @class */ (function () {
    function OcclusionProcessor() {
        this.enabled = true;
        this.occlusionFactor = 0.5;
        this.raycastDistance = 100;
    }
    OcclusionProcessor.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    OcclusionProcessor.prototype.isEnabled = function () {
        return this.enabled;
    };
    OcclusionProcessor.prototype.setOcclusionFactor = function (factor) {
        this.occlusionFactor = Math.max(0, Math.min(1, factor));
    };
    OcclusionProcessor.prototype.getOcclusionFactor = function () {
        return this.occlusionFactor;
    };
    OcclusionProcessor.prototype.setRaycastDistance = function (distance) {
        this.raycastDistance = distance;
    };
    OcclusionProcessor.prototype.getRaycastDistance = function () {
        return this.raycastDistance;
    };
    OcclusionProcessor.prototype.calculateOcclusion = function (source, listener, obstacles) {
        if (!this.enabled) {
            return 0;
        }
        var sPos = source.getPosition();
        var lPos = listener.getPosition();
        var occlusion = 0;
        var rayCount = 8;
        for (var i = 0; i < rayCount; i++) {
            var angle = (i / rayCount) * Math.PI * 2;
            var offset = {
                x: Math.cos(angle) * 0.5,
                y: Math.sin(angle) * 0.5,
                z: 0
            };
            var rayStart = {
                x: sPos.x + offset.x,
                y: sPos.y + offset.y,
                z: sPos.z + offset.z
            };
            var rayEnd = {
                x: lPos.x + offset.x,
                y: lPos.y + offset.y,
                z: lPos.z + offset.z
            };
            if (this.raycastHitsObstacle(rayStart, rayEnd, obstacles)) {
                occlusion += this.occlusionFactor / rayCount;
            }
        }
        return Math.min(1, occlusion);
    };
    OcclusionProcessor.prototype.raycastHitsObstacle = function (start, end, obstacles) {
        // Simplified raycast check
        for (var _i = 0, obstacles_1 = obstacles; _i < obstacles_1.length; _i++) {
            var obstacle = obstacles_1[_i];
            if (this.lineIntersectsBox(start, end, obstacle)) {
                return true;
            }
        }
        return false;
    };
    OcclusionProcessor.prototype.lineIntersectsBox = function (start, end, box) {
        // Simplified box intersection check
        return false;
    };
    OcclusionProcessor.prototype.applyOcclusionToVolume = function (volume, occlusion) {
        return volume * (1 - occlusion);
    };
    OcclusionProcessor.prototype.applyOcclusionToFilter = function (occlusion) {
        return 1 - occlusion * 0.8;
    };
    OcclusionProcessor.prototype.clone = function () {
        var clone = new OcclusionProcessor();
        clone.enabled = this.enabled;
        clone.occlusionFactor = this.occlusionFactor;
        clone.raycastDistance = this.raycastDistance;
        return clone;
    };
    return OcclusionProcessor;
}());
exports.OcclusionProcessor = OcclusionProcessor;
