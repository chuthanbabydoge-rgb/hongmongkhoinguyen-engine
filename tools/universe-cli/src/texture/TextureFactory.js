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
exports.TextureFactory = void 0;
var Texture_js_1 = require("./Texture.js");
var TextureFactory = /** @class */ (function () {
    function TextureFactory() {
    }
    TextureFactory.prototype.create = function (name, type) {
        return {
            id: (0, Texture_js_1.createTextureId)(),
            name: name,
            type: type,
            format: "PNG",
            width: 1024,
            height: 1024,
            depth: 1,
            mipmaps: true,
            filterMode: "Bilinear",
            wrapMode: "Repeat",
            anisotropy: 4,
            sRGB: true,
            readable: false,
            streaming: false,
            path: ""
        };
    };
    TextureFactory.prototype.clone = function (texture) {
        return __assign(__assign({}, texture), { id: (0, Texture_js_1.createTextureId)() });
    };
    TextureFactory.prototype.destroy = function (texture) {
        // Cleanup if needed
    };
    return TextureFactory;
}());
exports.TextureFactory = TextureFactory;
