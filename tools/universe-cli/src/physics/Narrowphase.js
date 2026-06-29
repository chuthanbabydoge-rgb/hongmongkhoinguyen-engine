"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Narrowphase = exports.NarrowphaseType = void 0;
var NarrowphaseType;
(function (NarrowphaseType) {
    NarrowphaseType["SAT"] = "sat";
    NarrowphaseType["GJK"] = "gjk";
    NarrowphaseType["EPA"] = "epa";
})(NarrowphaseType || (exports.NarrowphaseType = NarrowphaseType = {}));
var Narrowphase = /** @class */ (function () {
    function Narrowphase() {
        this.type = NarrowphaseType.SAT;
    }
    Narrowphase.prototype.detectCollision = function (colliderA, colliderB) {
        // Simplified collision detection
        if (this.checkAABBOverlap(colliderA, colliderB)) {
            return this.createManifold(colliderA, colliderB);
        }
        return null;
    };
    Narrowphase.prototype.checkAABBOverlap = function (a, b) {
        return (a.bounds[0] <= b.bounds[3] && a.bounds[3] >= b.bounds[0] &&
            a.bounds[1] <= b.bounds[4] && a.bounds[4] >= b.bounds[1] &&
            a.bounds[2] <= b.bounds[5] && a.bounds[5] >= b.bounds[2]);
    };
    Narrowphase.prototype.createManifold = function (colliderA, colliderB) {
        return {
            colliderA: colliderA,
            colliderB: colliderB,
            normal: [0, 1, 0],
            contacts: [],
            impulse: 0,
            relativeVelocity: 0,
            separation: 0
        };
    };
    Narrowphase.prototype.sphereSphereCollision = function (centerA, radiusA, centerB, radiusB) {
        var dx = centerA[0] - centerB[0];
        var dy = centerA[1] - centerB[1];
        var dz = centerA[2] - centerB[2];
        var distSq = dx * dx + dy * dy + dz * dz;
        var radiusSum = radiusA + radiusB;
        return distSq < radiusSum * radiusSum;
    };
    Narrowphase.prototype.capsuleCapsuleCollision = function () {
        return false;
    };
    Narrowphase.prototype.meshCollision = function () {
        return false;
    };
    Narrowphase.prototype.terrainCollision = function () {
        return false;
    };
    Narrowphase.prototype.setType = function (type) {
        this.type = type;
    };
    Narrowphase.prototype.getType = function () {
        return this.type;
    };
    return Narrowphase;
}());
exports.Narrowphase = Narrowphase;
