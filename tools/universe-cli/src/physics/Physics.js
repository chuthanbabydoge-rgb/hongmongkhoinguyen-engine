"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsType = void 0;
exports.createPhysicsId = createPhysicsId;
var PhysicsType;
(function (PhysicsType) {
    PhysicsType["Dynamic"] = "dynamic";
    PhysicsType["Static"] = "static";
    PhysicsType["Kinematic"] = "kinematic";
})(PhysicsType || (exports.PhysicsType = PhysicsType = {}));
function createPhysicsId() {
    return "physics_".concat(Date.now(), "_").concat(Math.random().toString(36).substr(2, 9));
}
