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
exports.RenderStateManager = void 0;
var RenderStateManager = /** @class */ (function () {
    function RenderStateManager() {
        this.state = {
            blend: { enabled: false, srcFactor: "One", dstFactor: "Zero", op: "Add" },
            depth: { enabled: true, writeEnabled: true, compareFunc: "Less" },
            stencil: {
                enabled: false,
                front: { compareFunc: "Always", failOp: "Keep", depthFailOp: "Keep", passOp: "Keep" },
                back: { compareFunc: "Always", failOp: "Keep", depthFailOp: "Keep", passOp: "Keep" }
            },
            cull: { enabled: true, mode: "Back" },
            rasterizer: { fillMode: "Solid", cullMode: "Back", frontFace: "CCW" },
            viewport: { x: 0, y: 0, width: 0, height: 0 },
            scissor: { x: 0, y: 0, width: 0, height: 0 }
        };
    }
    RenderStateManager.prototype.getState = function () {
        return __assign({}, this.state);
    };
    RenderStateManager.prototype.setState = function (state) {
        this.state = __assign(__assign({}, this.state), state);
    };
    RenderStateManager.prototype.setBlend = function (enabled) {
        this.state.blend.enabled = enabled;
    };
    RenderStateManager.prototype.setDepth = function (enabled, writeEnabled) {
        this.state.depth.enabled = enabled;
        this.state.depth.writeEnabled = writeEnabled;
    };
    RenderStateManager.prototype.setViewport = function (x, y, width, height) {
        this.state.viewport = { x: x, y: y, width: width, height: height };
    };
    RenderStateManager.prototype.setScissor = function (x, y, width, height) {
        this.state.scissor = { x: x, y: y, width: width, height: height };
    };
    return RenderStateManager;
}());
exports.RenderStateManager = RenderStateManager;
