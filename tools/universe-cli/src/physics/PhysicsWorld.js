"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsWorld = void 0;
var PhysicsLogger_js_1 = require("./PhysicsLogger.js");
var Rigidbody_js_1 = require("./Rigidbody.js");
var Broadphase_js_1 = require("./Broadphase.js");
var Narrowphase_js_1 = require("./Narrowphase.js");
var PhysicsSolver_js_1 = require("./PhysicsSolver.js");
var ForceGenerator_js_1 = require("./ForceGenerator.js");
var CollisionLayer_js_1 = require("./CollisionLayer.js");
var CollisionMatrix_js_1 = require("./CollisionMatrix.js");
var PhysicsWorld = /** @class */ (function () {
    function PhysicsWorld(id, settings) {
        this.bodies = new Map();
        this.colliders = new Map();
        this.constraints = new Map();
        this.manifolds = new Map();
        this.destroyed = false;
        this.id = id;
        this.settings = settings;
        this.logger = new PhysicsLogger_js_1.PhysicsLogger(id);
        this.gravity = settings.getGravity();
        this.timeStep = settings.getFixedDeltaTime();
        this.substeps = settings.getSubsteps();
        this.sleeping = settings.getSleeping();
        this.ccd = settings.getCCD();
        this.broadphase = new Broadphase_js_1.Broadphase();
        this.narrowphase = new Narrowphase_js_1.Narrowphase();
        this.solver = new PhysicsSolver_js_1.PhysicsSolver();
        this.forceGenerator = new ForceGenerator_js_1.ForceGenerator();
        this.collisionLayer = new CollisionLayer_js_1.CollisionLayer();
        this.collisionMatrix = new CollisionMatrix_js_1.CollisionMatrix();
    }
    PhysicsWorld.prototype.step = function (dt) {
        if (this.destroyed)
            return;
        var subDt = dt / this.substeps;
        for (var i = 0; i < this.substeps; i++) {
            this.substep(subDt);
        }
    };
    PhysicsWorld.prototype.substep = function (dt) {
        // Apply forces
        this.forceGenerator.applyGravity(this.bodies, this.gravity);
        this.forceGenerator.applyCustomForces(this.bodies);
        // Integrate velocities
        for (var _i = 0, _a = this.bodies.values(); _i < _a.length; _i++) {
            var body = _a[_i];
            if (body.awake && body.type !== "static") {
                Rigidbody_js_1.RigidbodyUtils.integrateVelocity(body, dt);
            }
        }
        // Broadphase collision detection
        var pairs = this.broadphase.findPairs(this.colliders);
        // Narrowphase collision detection
        for (var _b = 0, pairs_1 = pairs; _b < pairs_1.length; _b++) {
            var pair = pairs_1[_b];
            var manifold = this.narrowphase.detectCollision(pair.a, pair.b);
            if (manifold) {
                this.manifolds.set("".concat(pair.a.id, "_").concat(pair.b.id), manifold);
            }
        }
        // Solve constraints
        this.solver.solve(this.manifolds, this.constraints, dt);
        // Integrate positions
        for (var _c = 0, _d = this.bodies.values(); _c < _d.length; _c++) {
            var body = _d[_c];
            if (body.awake && body.type !== "static") {
                Rigidbody_js_1.RigidbodyUtils.integratePosition(body, dt);
            }
        }
        // Update sleeping
        if (this.sleeping) {
            this.updateSleeping();
        }
    };
    PhysicsWorld.prototype.addBody = function (body) {
        this.bodies.set(body.id, body);
        this.logger.log("Added body: ".concat(body.id));
    };
    PhysicsWorld.prototype.removeBody = function (bodyId) {
        return this.bodies.delete(bodyId);
    };
    PhysicsWorld.prototype.getBody = function (bodyId) {
        return this.bodies.get(bodyId);
    };
    PhysicsWorld.prototype.addCollider = function (collider) {
        this.colliders.set(collider.id, collider);
        this.broadphase.addCollider(collider);
    };
    PhysicsWorld.prototype.removeCollider = function (colliderId) {
        var collider = this.colliders.get(colliderId);
        if (collider) {
            this.broadphase.removeCollider(collider);
            return this.colliders.delete(colliderId);
        }
        return false;
    };
    PhysicsWorld.prototype.addConstraint = function (constraint) {
        this.constraints.set(constraint.id, constraint);
    };
    PhysicsWorld.prototype.removeConstraint = function (constraintId) {
        return this.constraints.delete(constraintId);
    };
    PhysicsWorld.prototype.raycast = function (origin, direction, maxDistance) {
        // Simplified raycast implementation
        return null;
    };
    PhysicsWorld.prototype.overlap = function (position, radius) {
        return this.broadphase.queryOverlap(position, radius);
    };
    PhysicsWorld.prototype.sweep = function (start, end, radius) {
        return null;
    };
    PhysicsWorld.prototype.setGravity = function (gravity) {
        this.gravity = gravity;
    };
    PhysicsWorld.prototype.getGravity = function () {
        return this.gravity;
    };
    PhysicsWorld.prototype.setTimeStep = function (timeStep) {
        this.timeStep = timeStep;
    };
    PhysicsWorld.prototype.setSubsteps = function (substeps) {
        this.substeps = substeps;
    };
    PhysicsWorld.prototype.enableSleeping = function (enable) {
        this.sleeping = enable;
    };
    PhysicsWorld.prototype.enableCCD = function (enable) {
        this.ccd = enable;
    };
    PhysicsWorld.prototype.wakeUp = function (bodyId) {
        var body = this.bodies.get(bodyId);
        if (body) {
            Rigidbody_js_1.RigidbodyUtils.wakeUp(body);
        }
    };
    PhysicsWorld.prototype.sleep = function (bodyId) {
        var body = this.bodies.get(bodyId);
        if (body) {
            Rigidbody_js_1.RigidbodyUtils.sleep(body);
        }
    };
    PhysicsWorld.prototype.updateSleeping = function () {
        for (var _i = 0, _a = this.bodies.values(); _i < _a.length; _i++) {
            var body = _a[_i];
            if (body.awake && Rigidbody_js_1.RigidbodyUtils.canSleep(body)) {
                Rigidbody_js_1.RigidbodyUtils.sleep(body);
            }
        }
    };
    PhysicsWorld.prototype.getCollisionLayer = function () {
        return this.collisionLayer;
    };
    PhysicsWorld.prototype.getCollisionMatrix = function () {
        return this.collisionMatrix;
    };
    PhysicsWorld.prototype.getBodies = function () {
        return Array.from(this.bodies.values());
    };
    PhysicsWorld.prototype.getColliders = function () {
        return Array.from(this.colliders.values());
    };
    PhysicsWorld.prototype.getConstraints = function () {
        return Array.from(this.constraints.values());
    };
    PhysicsWorld.prototype.getManifolds = function () {
        return Array.from(this.manifolds.values());
    };
    PhysicsWorld.prototype.destroy = function () {
        this.bodies.clear();
        this.colliders.clear();
        this.constraints.clear();
        this.manifolds.clear();
        this.destroyed = true;
        this.logger.log("Physics world destroyed: ".concat(this.id));
    };
    return PhysicsWorld;
}());
exports.PhysicsWorld = PhysicsWorld;
