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
exports.AnimationClipLibrary = void 0;
var AnimationClipLibrary = /** @class */ (function () {
    function AnimationClipLibrary() {
        this.clips = new Map();
        this.categories = new Map();
    }
    AnimationClipLibrary.prototype.addClip = function (clip) {
        this.clips.set(clip.id, clip);
    };
    AnimationClipLibrary.prototype.getClip = function (id) {
        return this.clips.get(id);
    };
    AnimationClipLibrary.prototype.getClipByName = function (name) {
        for (var _i = 0, _a = this.clips.values(); _i < _a.length; _i++) {
            var clip = _a[_i];
            if (clip.name === name) {
                return clip;
            }
        }
        return undefined;
    };
    AnimationClipLibrary.prototype.removeClip = function (id) {
        this.clips.delete(id);
    };
    AnimationClipLibrary.prototype.getAllClips = function () {
        return Array.from(this.clips.values());
    };
    AnimationClipLibrary.prototype.getClipsByCategory = function (category) {
        var _this = this;
        var clipIds = this.categories.get(category) || [];
        return clipIds.map(function (id) { return _this.clips.get(id); }).filter(function (c) { return c !== undefined; });
    };
    AnimationClipLibrary.prototype.addCategory = function (category, clipIds) {
        this.categories.set(category, clipIds);
    };
    AnimationClipLibrary.prototype.removeCategory = function (category) {
        this.categories.delete(category);
    };
    AnimationClipLibrary.prototype.getCategories = function () {
        return Array.from(this.categories.keys());
    };
    AnimationClipLibrary.prototype.hasClip = function (id) {
        return this.clips.has(id);
    };
    AnimationClipLibrary.prototype.clear = function () {
        this.clips.clear();
        this.categories.clear();
    };
    AnimationClipLibrary.prototype.getClipCount = function () {
        return this.clips.size;
    };
    AnimationClipLibrary.prototype.clone = function () {
        var clone = new AnimationClipLibrary();
        for (var _i = 0, _a = this.clips.values(); _i < _a.length; _i++) {
            var clip = _a[_i];
            clone.addClip(clip.clone());
        }
        for (var _b = 0, _c = this.categories; _b < _c.length; _b++) {
            var _d = _c[_b], category = _d[0], clipIds = _d[1];
            clone.addCategory(category, __spreadArray([], clipIds, true));
        }
        return clone;
    };
    return AnimationClipLibrary;
}());
exports.AnimationClipLibrary = AnimationClipLibrary;
