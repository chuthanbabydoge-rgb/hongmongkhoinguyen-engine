"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Texture2DBuilder = void 0;
var Texture2DBuilder = /** @class */ (function () {
    function Texture2DBuilder() {
        this.texture = {
            mipLevels: 1
        };
    }
    Texture2DBuilder.prototype.setId = function (id) {
        this.texture.id = id;
        return this;
    };
    Texture2DBuilder.prototype.setWidth = function (width) {
        this.texture.width = width;
        return this;
    };
    Texture2DBuilder.prototype.setHeight = function (height) {
        this.texture.height = height;
        return this;
    };
    Texture2DBuilder.prototype.setFormat = function (format) {
        this.texture.format = format;
        return this;
    };
    Texture2DBuilder.prototype.setMipLevels = function (mipLevels) {
        this.texture.mipLevels = mipLevels;
        return this;
    };
    Texture2DBuilder.prototype.setDescriptor = function (descriptor) {
        this.texture.descriptor = descriptor;
        return this;
    };
    Texture2DBuilder.prototype.setData = function (data) {
        this.texture.data = data;
        return this;
    };
    Texture2DBuilder.prototype.build = function () {
        if (!this.texture.id || !this.texture.width || !this.texture.height || !this.texture.format) {
            throw new Error("Incomplete texture 2D");
        }
        return {
            id: this.texture.id,
            width: this.texture.width,
            height: this.texture.height,
            format: this.texture.format,
            mipLevels: this.texture.mipLevels,
            descriptor: this.texture.descriptor || {
                width: this.texture.width,
                height: this.texture.height,
                format: this.texture.format,
                type: "texture2d",
                mipLevels: this.texture.mipLevels,
                usage: "sampled"
            },
            data: this.texture.data
        };
    };
    return Texture2DBuilder;
}());
exports.Texture2DBuilder = Texture2DBuilder;
