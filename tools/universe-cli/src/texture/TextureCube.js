"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureCube = void 0;
var TextureCube = /** @class */ (function () {
    function TextureCube() {
        this.faces = new Map();
    }
    TextureCube.prototype.setFace = function (face, texture) {
        this.faces.set(face, texture);
    };
    TextureCube.prototype.getFace = function (face) {
        return this.faces.get(face);
    };
    TextureCube.prototype.listFaces = function () {
        return Array.from(this.faces.values());
    };
    TextureCube.prototype.isComplete = function () {
        return this.faces.size === 6;
    };
    TextureCube.prototype.clear = function () {
        this.faces.clear();
    };
    return TextureCube;
}());
exports.TextureCube = TextureCube;
