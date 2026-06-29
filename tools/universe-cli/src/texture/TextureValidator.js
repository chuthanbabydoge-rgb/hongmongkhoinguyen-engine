"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureValidator = void 0;
var TextureValidator = /** @class */ (function () {
    function TextureValidator() {
    }
    TextureValidator.prototype.validate = function (texture) {
        var errors = [];
        var warnings = [];
        if (!texture.id) {
            errors.push("Texture ID is required");
        }
        if (!texture.name) {
            errors.push("Texture name is required");
        }
        if (!texture.type) {
            errors.push("Texture type is required");
        }
        if (!texture.format) {
            errors.push("Texture format is required");
        }
        if (texture.width <= 0 || texture.height <= 0) {
            errors.push("Texture dimensions must be positive");
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    TextureValidator.prototype.validateFormat = function (format) {
        var errors = [];
        var warnings = [];
        var validFormats = ["PNG", "JPG", "JPEG", "DDS", "KTX", "KTX2", "TGA", "BMP", "EXR", "HDR", "WEBP", "ASTC", "BC1", "BC3", "BC5", "BC7", "ETC2", "PVRTC"];
        if (!validFormats.includes(format)) {
            errors.push("Invalid format: ".concat(format));
        }
        return { valid: errors.length === 0, errors: errors, warnings: warnings };
    };
    return TextureValidator;
}());
exports.TextureValidator = TextureValidator;
