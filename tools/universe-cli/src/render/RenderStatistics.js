"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderStatisticsManager = void 0;
var RenderStatisticsManager = /** @class */ (function () {
    function RenderStatisticsManager() {
        this.stats = {
            frameCount: 0,
            drawCalls: 0,
            triangles: 0,
            vertices: 0,
            shaderSwitches: 0,
            materialSwitches: 0,
            textureBindings: 0,
            fps: 0,
            frameTime: 0
        };
        this.lastFrameTime = 0;
    }
    RenderStatisticsManager.prototype.beginFrame = function () {
        this.lastFrameTime = performance.now();
    };
    RenderStatisticsManager.prototype.endFrame = function () {
        var now = performance.now();
        this.stats.frameTime = now - this.lastFrameTime;
        this.stats.frameCount++;
        this.stats.fps = 1000 / this.stats.frameTime;
    };
    RenderStatisticsManager.prototype.addDrawCall = function (triangleCount, vertexCount) {
        this.stats.drawCalls++;
        this.stats.triangles += triangleCount;
        this.stats.vertices += vertexCount;
    };
    RenderStatisticsManager.prototype.addShaderSwitch = function () {
        this.stats.shaderSwitches++;
    };
    RenderStatisticsManager.prototype.addMaterialSwitch = function () {
        this.stats.materialSwitches++;
    };
    RenderStatisticsManager.prototype.addTextureBinding = function () {
        this.stats.textureBindings++;
    };
    RenderStatisticsManager.prototype.getStatistics = function () {
        return __assign({}, this.stats);
    };
    RenderStatisticsManager.prototype.reset = function () {
        this.stats = {
            frameCount: 0,
            drawCalls: 0,
            triangles: 0,
            vertices: 0,
            shaderSwitches: 0,
            materialSwitches: 0,
            textureBindings: 0,
            fps: 0,
            frameTime: 0
        };
    };
    return RenderStatisticsManager;
}());
exports.RenderStatisticsManager = RenderStatisticsManager;
