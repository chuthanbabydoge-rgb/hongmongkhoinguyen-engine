"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldStreaming = void 0;
var WorldStreaming = /** @class */ (function () {
    function WorldStreaming(type) {
        this.type = type;
    }
    WorldStreaming.prototype.start = function (world, position) {
        switch (this.type) {
            case "distance":
                this.distanceStreaming(world, position);
                break;
            case "trigger":
                this.triggerStreaming(world, position);
                break;
            case "portal":
                this.portalStreaming(world, position);
                break;
            case "async":
                this.asyncStreaming(world, position);
                break;
            case "background":
                this.backgroundStreaming(world, position);
                break;
        }
    };
    WorldStreaming.prototype.stop = function () {
        // Stop streaming
    };
    WorldStreaming.prototype.distanceStreaming = function (world, position) {
        // Distance-based streaming
    };
    WorldStreaming.prototype.triggerStreaming = function (world, position) {
        // Trigger-based streaming
    };
    WorldStreaming.prototype.portalStreaming = function (world, position) {
        // Portal-based streaming
    };
    WorldStreaming.prototype.asyncStreaming = function (world, position) {
        // Async streaming
    };
    WorldStreaming.prototype.backgroundStreaming = function (world, position) {
        // Background streaming
    };
    return WorldStreaming;
}());
exports.WorldStreaming = WorldStreaming;
