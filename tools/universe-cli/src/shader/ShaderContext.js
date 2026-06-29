"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderContextFactory = void 0;
var ShaderLogger_js_1 = require("./ShaderLogger.js");
var ShaderContextFactory = /** @class */ (function () {
    function ShaderContextFactory() {
    }
    ShaderContextFactory.create = function (shader, deltaTime, elapsedTime) {
        return {
            shader: shader,
            logger: new ShaderLogger_js_1.ShaderLogger(shader.id),
            deltaTime: deltaTime,
            elapsedTime: elapsedTime
        };
    };
    return ShaderContextFactory;
}());
exports.ShaderContextFactory = ShaderContextFactory;
