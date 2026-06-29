"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderProgram = void 0;
var ShaderProgram = /** @class */ (function () {
    function ShaderProgram() {
        this.shaders = new Map();
    }
    ShaderProgram.prototype.addShader = function (stage, shader) {
        this.shaders.set(stage, shader);
    };
    ShaderProgram.prototype.getShader = function (stage) {
        return this.shaders.get(stage);
    };
    ShaderProgram.prototype.listShaders = function () {
        return Array.from(this.shaders.values());
    };
    ShaderProgram.prototype.hasStage = function (stage) {
        return this.shaders.has(stage);
    };
    ShaderProgram.prototype.isComplete = function () {
        return this.shaders.size > 0;
    };
    ShaderProgram.prototype.clear = function () {
        this.shaders.clear();
    };
    return ShaderProgram;
}());
exports.ShaderProgram = ShaderProgram;
