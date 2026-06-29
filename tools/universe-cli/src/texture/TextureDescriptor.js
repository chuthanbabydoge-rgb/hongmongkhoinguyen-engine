"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureDescriptorBuilder = void 0;
var TextureDescriptorBuilder = /** @class */ (function () {
    function TextureDescriptorBuilder() {
        this.descriptor = {
            width: 1,
            height: 1,
            format: "rgba8",
            type: "texture2d",
            mipLevels: 1,
            usage: "sampled"
        };
    }
    TextureDescriptorBuilder.prototype.setWidth = function (width) {
        this.descriptor.width = width;
        return this;
    };
    TextureDescriptorBuilder.prototype.setHeight = function (height) {
        this.descriptor.height = height;
        return this;
    };
    TextureDescriptorBuilder.prototype.setDepth = function (depth) {
        this.descriptor.depth = depth;
        return this;
    };
    TextureDescriptorBuilder.prototype.setFormat = function (format) {
        this.descriptor.format = format;
        return this;
    };
    TextureDescriptorBuilder.prototype.setType = function (type) {
        this.descriptor.type = type;
        return this;
    };
    TextureDescriptorBuilder.prototype.setMipLevels = function (mipLevels) {
        this.descriptor.mipLevels = mipLevels;
        return this;
    };
    TextureDescriptorBuilder.prototype.setArrayLayers = function (arrayLayers) {
        this.descriptor.arrayLayers = arrayLayers;
        return this;
    };
    TextureDescriptorBuilder.prototype.setUsage = function (usage) {
        this.descriptor.usage = usage;
        return this;
    };
    TextureDescriptorBuilder.prototype.setSamples = function (samples) {
        this.descriptor.samples = samples;
        return this;
    };
    TextureDescriptorBuilder.prototype.build = function () {
        if (!this.descriptor.width || !this.descriptor.height || !this.descriptor.format || !this.descriptor.type || !this.descriptor.mipLevels || !this.descriptor.usage) {
            throw new Error("Incomplete texture descriptor");
        }
        return this.descriptor;
    };
    return TextureDescriptorBuilder;
}());
exports.TextureDescriptorBuilder = TextureDescriptorBuilder;
