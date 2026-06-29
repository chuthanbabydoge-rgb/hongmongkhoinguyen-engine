"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureViewBuilder = void 0;
var TextureViewBuilder = /** @class */ (function () {
    function TextureViewBuilder() {
        this.view = {
            baseMipLevel: 0,
            mipLevelCount: 1,
            baseArrayLayer: 0,
            arrayLayerCount: 1
        };
    }
    TextureViewBuilder.prototype.setTextureId = function (textureId) {
        this.view.textureId = textureId;
        return this;
    };
    TextureViewBuilder.prototype.setFormat = function (format) {
        this.view.format = format;
        return this;
    };
    TextureViewBuilder.prototype.setDimension = function (dimension) {
        this.view.dimension = dimension;
        return this;
    };
    TextureViewBuilder.prototype.setBaseMipLevel = function (level) {
        this.view.baseMipLevel = level;
        return this;
    };
    TextureViewBuilder.prototype.setMipLevelCount = function (count) {
        this.view.mipLevelCount = count;
        return this;
    };
    TextureViewBuilder.prototype.setBaseArrayLayer = function (layer) {
        this.view.baseArrayLayer = layer;
        return this;
    };
    TextureViewBuilder.prototype.setArrayLayerCount = function (count) {
        this.view.arrayLayerCount = count;
        return this;
    };
    TextureViewBuilder.prototype.build = function () {
        if (!this.view.textureId || !this.view.format || !this.view.dimension) {
            throw new Error("Incomplete texture view");
        }
        return {
            id: "view_".concat(Date.now(), "_").concat(Math.random().toString(36).substr(2, 9)),
            textureId: this.view.textureId,
            format: this.view.format,
            dimension: this.view.dimension,
            baseMipLevel: this.view.baseMipLevel,
            mipLevelCount: this.view.mipLevelCount,
            baseArrayLayer: this.view.baseArrayLayer,
            arrayLayerCount: this.view.arrayLayerCount
        };
    };
    return TextureViewBuilder;
}());
exports.TextureViewBuilder = TextureViewBuilder;
