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
exports.WorldLODManager = void 0;
var WorldLODManager = /** @class */ (function () {
    function WorldLODManager() {
        this.lods = [
            { level: "near", distance: 50, quality: 1.0 },
            { level: "medium", distance: 200, quality: 0.75 },
            { level: "far", distance: 500, quality: 0.5 },
            { level: "ultra_far", distance: 1000, quality: 0.25 }
        ];
    }
    WorldLODManager.prototype.calculateLOD = function (distance) {
        for (var _i = 0, _a = this.lods; _i < _a.length; _i++) {
            var lod = _a[_i];
            if (distance <= lod.distance) {
                return lod;
            }
        }
        return this.lods[this.lods.length - 1];
    };
    WorldLODManager.prototype.addLOD = function (lod) {
        this.lods.push(lod);
        this.lods.sort(function (a, b) { return a.distance - b.distance; });
    };
    WorldLODManager.prototype.removeLOD = function (level) {
        this.lods = this.lods.filter(function (lod) { return lod.level !== level; });
    };
    WorldLODManager.prototype.getLODs = function () {
        return __spreadArray([], this.lods, true);
    };
    return WorldLODManager;
}());
exports.WorldLODManager = WorldLODManager;
