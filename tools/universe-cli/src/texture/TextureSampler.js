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
exports.TextureSampler = void 0;
var TextureSampler = /** @class */ (function () {
    function TextureSampler() {
        this.state = {
            filterMode: "Bilinear",
            wrapMode: "Repeat",
            anisotropy: 4,
            mipLodBias: 0,
            minLod: 0,
            maxLod: 1000
        };
    }
    TextureSampler.prototype.setState = function (state) {
        this.state = __assign(__assign({}, this.state), state);
    };
    TextureSampler.prototype.getState = function () {
        return __assign({}, this.state);
    };
    TextureSampler.prototype.setFilterMode = function (filterMode) {
        this.state.filterMode = filterMode;
    };
    TextureSampler.prototype.setWrapMode = function (wrapMode) {
        this.state.wrapMode = wrapMode;
    };
    TextureSampler.prototype.setAnisotropy = function (anisotropy) {
        this.state.anisotropy = anisotropy;
    };
    TextureSampler.prototype.reset = function () {
        this.state = {
            filterMode: "Bilinear",
            wrapMode: "Repeat",
            anisotropy: 4,
            mipLodBias: 0,
            minLod: 0,
            maxLod: 1000
        };
    };
    return TextureSampler;
}());
exports.TextureSampler = TextureSampler;
