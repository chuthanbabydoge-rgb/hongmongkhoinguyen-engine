"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureArray = void 0;
var TextureArray = /** @class */ (function () {
    function TextureArray() {
        this.textures = [];
    }
    TextureArray.prototype.add = function (texture) {
        this.textures.push(texture);
    };
    TextureArray.prototype.remove = function (textureId) {
        var index = this.textures.findIndex(function (t) { return t.id === textureId; });
        if (index !== -1) {
            this.textures.splice(index, 1);
            return true;
        }
        return false;
    };
    TextureArray.prototype.get = function (index) {
        return this.textures[index];
    };
    TextureArray.prototype.list = function () {
        return __spreadArray([], this.textures, true);
    };
    TextureArray.prototype.count = function () {
        return this.textures.length;
    };
    TextureArray.prototype.clear = function () {
        this.textures = [];
    };
    return TextureArray;
}());
exports.TextureArray = TextureArray;
