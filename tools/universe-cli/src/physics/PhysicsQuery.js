"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsQuery = void 0;
var PhysicsQuery = /** @class */ (function () {
    function PhysicsQuery() {
    }
    PhysicsQuery.raycast = function (origin, direction, maxDistance) {
        return null;
    };
    PhysicsQuery.raycastAll = function (origin, direction, maxDistance) {
        return [];
    };
    PhysicsQuery.overlapSphere = function (position, radius) {
        return [];
    };
    PhysicsQuery.overlapBox = function (center, halfExtents) {
        return [];
    };
    PhysicsQuery.overlapCapsule = function (start, end, radius) {
        return [];
    };
    PhysicsQuery.sweepSphere = function (start, end, radius) {
        return null;
    };
    PhysicsQuery.sweepCapsule = function (start, end, radius, height) {
        return null;
    };
    PhysicsQuery.sweepBox = function (start, end, halfExtents) {
        return null;
    };
    PhysicsQuery.closestPoint = function (position, collider) {
        return [0, 0, 0];
    };
    PhysicsQuery.distance = function (positionA, positionB) {
        var dx = positionA[0] - positionB[0];
        var dy = positionA[1] - positionB[1];
        var dz = positionA[2] - positionB[2];
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    };
    PhysicsQuery.penetration = function (colliderA, colliderB) {
        return 0;
    };
    return PhysicsQuery;
}());
exports.PhysicsQuery = PhysicsQuery;
