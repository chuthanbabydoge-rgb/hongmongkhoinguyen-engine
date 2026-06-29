"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureCompression = void 0;
var TextureCompression = /** @class */ (function () {
    function TextureCompression() {
    }
    TextureCompression.getSupportedFormats = function () {
        return [
            "none",
            "bc1",
            "bc2",
            "bc3",
            "bc4",
            "bc5",
            "bc6h",
            "bc7",
            "etc1",
            "etc2",
            "astc4x4",
            "astc6x6",
            "astc8x8",
            "pvr"
        ];
    };
    TextureCompression.isFormatSupported = function (format) {
        return this.getSupportedFormats().includes(format);
    };
    TextureCompression.getCompressionRatio = function (format) {
        switch (format) {
            case "none":
                return 1;
            case "bc1":
            case "bc4":
            case "etc1":
                return 6;
            case "bc2":
            case "bc3":
            case "bc5":
            case "etc2":
                return 4;
            case "bc6h":
            case "bc7":
                return 3;
            case "astc4x4":
                return 6;
            case "astc6x6":
                return 4;
            case "astc8x8":
                return 3;
            case "pvr":
                return 4;
            default:
                return 1;
        }
    };
    TextureCompression.estimateCompressedSize = function (width, height, format) {
        var ratio = this.getCompressionRatio(format);
        return Math.ceil((width * height * 4) / ratio);
    };
    return TextureCompression;
}());
exports.TextureCompression = TextureCompression;
