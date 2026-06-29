"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureContextFactory = void 0;
var TextureLogger_js_1 = require("./TextureLogger.js");
var TextureContextFactory = /** @class */ (function () {
    function TextureContextFactory() {
    }
    TextureContextFactory.create = function (texture, deltaTime, elapsedTime) {
        return {
            texture: texture,
            logger: new TextureLogger_js_1.TextureLogger(texture.id),
            deltaTime: deltaTime,
            elapsedTime: elapsedTime
        };
    };
    return TextureContextFactory;
}());
exports.TextureContextFactory = TextureContextFactory;
