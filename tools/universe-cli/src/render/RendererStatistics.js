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
exports.RendererStatistics = void 0;
var RendererStatistics = /** @class */ (function () {
    function RendererStatistics() {
        this.stats = {
            drawCalls: 0,
            triangles: 0,
            vertices: 0,
            fps: 0,
            frameTime: 0,
            gpuTime: 0,
            cpuTime: 0,
            memoryUsage: 0,
            textureCount: 0,
            meshCount: 0
        };
    }
    RendererStatistics.prototype.getStats = function () {
        return __assign({}, this.stats);
    };
    RendererStatistics.prototype.updateDrawCalls = function (count) {
        this.stats.drawCalls = count;
    };
    RendererStatistics.prototype.updateTriangles = function (count) {
        this.stats.triangles = count;
    };
    RendererStatistics.prototype.updateVertices = function (count) {
        this.stats.vertices = count;
    };
    RendererStatistics.prototype.updateFPS = function (fps) {
        this.stats.fps = fps;
    };
    RendererStatistics.prototype.updateFrameTime = function (time) {
        this.stats.frameTime = time;
    };
    RendererStatistics.prototype.updateGPUTime = function (time) {
        this.stats.gpuTime = time;
    };
    RendererStatistics.prototype.updateCPUTime = function (time) {
        this.stats.cpuTime = time;
    };
    RendererStatistics.prototype.updateMemoryUsage = function (usage) {
        this.stats.memoryUsage = usage;
    };
    RendererStatistics.prototype.updateTextureCount = function (count) {
        this.stats.textureCount = count;
    };
    RendererStatistics.prototype.updateMeshCount = function (count) {
        this.stats.meshCount = count;
    };
    RendererStatistics.prototype.reset = function () {
        this.stats = {
            drawCalls: 0,
            triangles: 0,
            vertices: 0,
            fps: 0,
            frameTime: 0,
            gpuTime: 0,
            cpuTime: 0,
            memoryUsage: 0,
            textureCount: 0,
            meshCount: 0
        };
    };
    return RendererStatistics;
}());
exports.RendererStatistics = RendererStatistics;
