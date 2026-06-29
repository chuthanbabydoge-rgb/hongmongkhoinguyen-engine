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
exports.BoneHierarchy = void 0;
var BoneHierarchy = /** @class */ (function () {
    function BoneHierarchy() {
        this.parentMap = new Map();
        this.childrenMap = new Map();
    }
    BoneHierarchy.prototype.addBone = function (boneName, parentName) {
        var _a;
        this.parentMap.set(boneName, parentName);
        if (!this.childrenMap.has(parentName)) {
            this.childrenMap.set(parentName, []);
        }
        (_a = this.childrenMap.get(parentName)) === null || _a === void 0 ? void 0 : _a.push(boneName);
    };
    BoneHierarchy.prototype.removeBone = function (boneName) {
        var parent = this.parentMap.get(boneName);
        if (parent) {
            var children = this.childrenMap.get(parent);
            if (children) {
                var index = children.indexOf(boneName);
                if (index !== -1) {
                    children.splice(index, 1);
                }
            }
        }
        this.parentMap.delete(boneName);
        this.childrenMap.delete(boneName);
    };
    BoneHierarchy.prototype.getParent = function (boneName) {
        return this.parentMap.get(boneName);
    };
    BoneHierarchy.prototype.getChildren = function (boneName) {
        return this.childrenMap.get(boneName) || [];
    };
    BoneHierarchy.prototype.getRootBones = function () {
        var roots = [];
        for (var _i = 0, _a = this.parentMap; _i < _a.length; _i++) {
            var _b = _a[_i], bone = _b[0], parent_1 = _b[1];
            if (parent_1 === "" || !this.parentMap.has(parent_1)) {
                roots.push(bone);
            }
        }
        return roots;
    };
    BoneHierarchy.prototype.clone = function () {
        var clone = new BoneHierarchy();
        clone.parentMap = new Map(this.parentMap);
        clone.childrenMap = new Map();
        for (var _i = 0, _a = this.childrenMap; _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], value = _b[1];
            clone.childrenMap.set(key, __spreadArray([], value, true));
        }
        return clone;
    };
    return BoneHierarchy;
}());
exports.BoneHierarchy = BoneHierarchy;
