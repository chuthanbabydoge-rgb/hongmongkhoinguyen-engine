"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureBuilder = void 0;
var Texture_js_1 = require("./Texture.js");
var TextureBuilder = /** @class */ (function () {
    function TextureBuilder() {
        this.texture = null;
        this.reset();
    }
    TextureBuilder.prototype.reset = function () {
        this.texture = null;
    };
    TextureBuilder.prototype.setName = function (name) {
        if (this.texture) {
            this.texture.name = name;
        }
        return this;
    };
    TextureBuilder.prototype.setType = function (type) {
        if (this.texture) {
            this.texture.type = type;
        }
        return this;
    };
    TextureBuilder.prototype.setFormat = function (format) {
        if (this.texture) {
            this.texture.format = format;
        }
        return this;
    };
    TextureBuilder.prototype.setDimensions = function (width, height, depth) {
        if (depth === void 0) { depth = 1; }
        if (this.texture) {
            this.texture.width = width;
            this.texture.height = height;
            this.texture.depth = depth;
        }
        return this;
    };
    TextureBuilder.prototype.setMipmaps = function (mipmaps) {
        if (this.texture) {
            this.texture.mipmaps = mipmaps;
        }
        return this;
    };
    TextureBuilder.prototype.setFilterMode = function (filterMode) {
        if (this.texture) {
            this.texture.filterMode = filterMode;
        }
        return this;
    };
    TextureBuilder.prototype.setWrapMode = function (wrapMode) {
        if (this.texture) {
            this.texture.wrapMode = wrapMode;
        }
        return this;
    };
    TextureBuilder.prototype.setAnisotropy = function (anisotropy) {
        if (this.texture) {
            this.texture.anisotropy = anisotropy;
        }
        return this;
    };
    TextureBuilder.prototype.setSRGB = function (sRGB) {
        if (this.texture) {
            this.texture.sRGB = sRGB;
        }
        return this;
    };
    TextureBuilder.prototype.setReadable = function (readable) {
        if (this.texture) {
            this.texture.readable = readable;
        }
        return this;
    };
    TextureBuilder.prototype.setStreaming = function (streaming) {
        if (this.texture) {
            this.texture.streaming = streaming;
        }
        return this;
    };
    TextureBuilder.prototype.setPath = function (path) {
        if (this.texture) {
            this.texture.path = path;
        }
        return this;
    };
    TextureBuilder.prototype.build = function (name, type) {
        this.texture = {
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
        return this.texture;
    };
    TextureBuilder.prototype.getTexture = function () {
        return this.texture;
    };
    return TextureBuilder;
}());
exports.TextureBuilder = TextureBuilder;
