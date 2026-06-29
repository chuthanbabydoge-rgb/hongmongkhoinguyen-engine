"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureMipmapGenerator = void 0;
var TextureMipmapGenerator = /** @class */ (function () {
    function TextureMipmapGenerator() {
    }
    TextureMipmapGenerator.generateMipmaps = function (width, height, maxLevels) {
        if (maxLevels === void 0) { maxLevels = 0; }
        var levels = [];
        var currentWidth = width;
        var currentHeight = height;
        var level = 0;
        while (currentWidth > 1 || currentHeight > 1) {
            levels.push({
                level: level,
                width: currentWidth,
                height: currentHeight
            });
            currentWidth = Math.max(1, Math.floor(currentWidth / 2));
            currentHeight = Math.max(1, Math.floor(currentHeight / 2));
            level++;
            if (maxLevels > 0 && level >= maxLevels) {
                break;
            }
        }
        return levels;
    };
    TextureMipmapGenerator.calculateMipmapCount = function (width, height) {
        var maxDimension = Math.max(width, height);
        return Math.floor(Math.log2(maxDimension)) + 1;
    };
    TextureMipmapGenerator.getMipmapSize = function (baseSize, level) {
        return Math.max(1, Math.floor(baseSize / Math.pow(2, level)));
    };
    return TextureMipmapGenerator;
}());
exports.TextureMipmapGenerator = TextureMipmapGenerator;
