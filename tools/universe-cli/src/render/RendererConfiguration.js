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
exports.RendererConfigurationManager = void 0;
var RendererConfigurationManager = /** @class */ (function () {
    function RendererConfigurationManager() {
        this.configuration = {
            type: "OpenGL",
            width: 1920,
            height: 1080,
            fullscreen: false,
            vsync: true,
            multisample: 4,
            targetFPS: 60,
            quality: "High"
        };
    }
    RendererConfigurationManager.prototype.getConfiguration = function () {
        return __assign({}, this.configuration);
    };
    RendererConfigurationManager.prototype.setConfiguration = function (config) {
        this.configuration = __assign(__assign({}, this.configuration), config);
    };
    RendererConfigurationManager.prototype.reset = function () {
        this.configuration = {
            type: "OpenGL",
            width: 1920,
            height: 1080,
            fullscreen: false,
            vsync: true,
            multisample: 4,
            targetFPS: 60,
            quality: "High"
        };
    };
    return RendererConfigurationManager;
}());
exports.RendererConfigurationManager = RendererConfigurationManager;
