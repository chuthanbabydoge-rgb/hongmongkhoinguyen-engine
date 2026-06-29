"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialContextFactory = void 0;
var MaterialLogger_js_1 = require("./MaterialLogger.js");
var MaterialContextFactory = /** @class */ (function () {
    function MaterialContextFactory() {
    }
    MaterialContextFactory.create = function (material, deltaTime, elapsedTime) {
        return {
            material: material,
            logger: new MaterialLogger_js_1.MaterialLogger(material.id),
            deltaTime: deltaTime,
            elapsedTime: elapsedTime
        };
    };
    return MaterialContextFactory;
}());
exports.MaterialContextFactory = MaterialContextFactory;
