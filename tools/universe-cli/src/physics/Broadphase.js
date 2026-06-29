"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Broadphase = exports.BroadphaseType = void 0;
var BroadphaseType;
(function (BroadphaseType) {
    BroadphaseType["DynamicAABBTree"] = "dynamicAABBTree";
    BroadphaseType["SweepAndPrune"] = "sweepAndPrune";
    BroadphaseType["BVH"] = "bvh";
    BroadphaseType["Grid"] = "grid";
})(BroadphaseType || (exports.BroadphaseType = BroadphaseType = {}));
var Broadphase = /** @class */ (function () {
    function Broadphase() {
        this.colliders = new Map();
        this.type = BroadphaseType.DynamicAABBTree;
    }
    Broadphase.prototype.addCollider = function (collider) {
        this.colliders.set(collider.id, collider);
    };
    Broadphase.prototype.removeCollider = function (collider) {
        this.colliders.delete(collider.id);
    };
    Broadphase.prototype.findPairs = function (colliders) {
        var pairs = [];
        var colliderArray = Array.from(colliders.values());
        for (var i = 0; i < colliderArray.length; i++) {
            for (var j = i + 1; j < colliderArray.length; j++) {
                var a = colliderArray[i];
                var b = colliderArray[j];
                if (this.checkAABBOverlap(a, b)) {
                    pairs.push({ a: a, b: b });
                }
            }
        }
        return pairs;
    };
    Broadphase.prototype.queryOverlap = function (position, radius) {
        var results = [];
        var radiusSq = radius * radius;
        for (var _i = 0, _a = this.colliders.values(); _i < _a.length; _i++) {
            var collider = _a[_i];
            var cx = (collider.bounds[0] + collider.bounds[3]) / 2;
            var cy = (collider.bounds[1] + collider.bounds[4]) / 2;
            var cz = (collider.bounds[2] + collider.bounds[5]) / 2;
            var dx = cx - position[0];
            var dy = cy - position[1];
            var dz = cz - position[2];
            var distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < radiusSq) {
                results.push(collider);
            }
        }
        return results;
    };
    Broadphase.prototype.checkAABBOverlap = function (a, b) {
        return (a.bounds[0] <= b.bounds[3] && a.bounds[3] >= b.bounds[0] &&
            a.bounds[1] <= b.bounds[4] && a.bounds[4] >= b.bounds[1] &&
            a.bounds[2] <= b.bounds[5] && a.bounds[5] >= b.bounds[2]);
    };
    Broadphase.prototype.setType = function (type) {
        this.type = type;
    };
    Broadphase.prototype.getType = function () {
        return this.type;
    };
    Broadphase.prototype.clear = function () {
        this.colliders.clear();
    };
    return Broadphase;
}());
exports.Broadphase = Broadphase;
