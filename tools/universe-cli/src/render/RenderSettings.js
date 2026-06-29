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
exports.RenderSettingsManager = void 0;
var RenderSettingsManager = /** @class */ (function () {
    function RenderSettingsManager() {
        this.settings = {
            vsync: true,
            msaa: 1,
            hdr: false,
            gamma: 2.2,
            exposure: 1.0,
            bloom: true,
            shadows: true,
            ambientOcclusion: true,
            ssr: false,
            fog: true
        };
    }
    RenderSettingsManager.prototype.getSettings = function () {
        return __assign({}, this.settings);
    };
    RenderSettingsManager.prototype.setSettings = function (settings) {
        this.settings = __assign(__assign({}, this.settings), settings);
    };
    RenderSettingsManager.prototype.setVSync = function (enabled) {
        this.settings.vsync = enabled;
    };
    RenderSettingsManager.prototype.setMSAA = function (samples) {
        this.settings.msaa = samples;
    };
    RenderSettingsManager.prototype.setHDR = function (enabled) {
        this.settings.hdr = enabled;
    };
    RenderSettingsManager.prototype.setShadows = function (enabled) {
        this.settings.shadows = enabled;
    };
    return RenderSettingsManager;
}());
exports.RenderSettingsManager = RenderSettingsManager;
