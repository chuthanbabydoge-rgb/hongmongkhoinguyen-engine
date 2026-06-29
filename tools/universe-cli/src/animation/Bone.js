"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bone = void 0;
var Bone = /** @class */ (function () {
    function Bone(name, parentName) {
        if (parentName === void 0) { parentName = ""; }
        this.name = name;
        this.parentName = parentName;
        this.position = { x: 0, y: 0, z: 0 };
        this.rotation = { x: 0, y: 0, z: 0, w: 1 };
        this.scale = { x: 1, y: 1, z: 1 };
        this.length = 1;
    }
    Bone.prototype.setPosition = function (x, y, z) {
        this.position = { x: x, y: y, z: z };
    };
    Bone.prototype.setRotation = function (x, y, z, w) {
        this.rotation = { x: x, y: y, z: z, w: w };
    };
    Bone.prototype.setScale = function (x, y, z) {
        this.scale = { x: x, y: y, z: z };
    };
    Bone.prototype.setLength = function (length) {
        this.length = Math.max(0, length);
    };
    Bone.prototype.getPosition = function () {
        return __assign({}, this.position);
    };
    Bone.prototype.getRotation = function () {
        return __assign({}, this.rotation);
    };
    Bone.prototype.getScale = function () {
        return __assign({}, this.scale);
    };
    Bone.prototype.getLength = function () {
        return this.length;
    };
    Bone.prototype.clone = function () {
        var clone = new Bone(this.name, this.parentName);
        clone.position = __assign({}, this.position);
        clone.rotation = __assign({}, this.rotation);
        clone.scale = __assign({}, this.scale);
        clone.length = this.length;
        return clone;
    };
    return Bone;
}());
exports.Bone = Bone;
