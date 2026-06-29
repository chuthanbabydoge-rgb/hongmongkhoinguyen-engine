"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderFrameManager = void 0;
var RenderFrameManager = /** @class */ (function () {
    function RenderFrameManager() {
        this.frameCount = 0;
        this.currentFrame = {
            id: 0,
            index: 0,
            timestamp: 0,
            deltaTime: 0,
            totalTime: 0
        };
    }
    RenderFrameManager.prototype.beginFrame = function () {
        this.frameCount++;
        this.currentFrame = {
            id: this.frameCount,
            index: this.frameCount,
            timestamp: Date.now(),
            deltaTime: 0,
            totalTime: 0
        };
    };
    RenderFrameManager.prototype.endFrame = function () {
        var now = Date.now();
        this.currentFrame.deltaTime = now - this.currentFrame.timestamp;
        this.currentFrame.totalTime += this.currentFrame.deltaTime;
    };
    RenderFrameManager.prototype.getCurrentFrame = function () {
        return this.currentFrame;
    };
    RenderFrameManager.prototype.getFrameCount = function () {
        return this.frameCount;
    };
    return RenderFrameManager;
}());
exports.RenderFrameManager = RenderFrameManager;
