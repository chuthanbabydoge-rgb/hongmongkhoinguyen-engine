"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.Agent = void 0;
var AI_js_1 = require("./AI.js");
var Brain_js_1 = require("./Brain.js");
var Blackboard_js_1 = require("./Blackboard.js");
var Agent = /** @class */ (function (_super) {
    __extends(Agent, _super);
    function Agent(id, name) {
        var _this = _super.call(this, id, name, AI_js_1.AIType.BehaviorTree) || this;
        _this.position = { x: 0, y: 0, z: 0 };
        _this.velocity = { x: 0, y: 0, z: 0 };
        _this.rotation = { x: 0, y: 0, z: 0 };
        _this.speed = 0;
        _this.maxSpeed = 5;
        _this.acceleration = 10;
        _this.brain = new Brain_js_1.Brain(_this);
        _this.blackboard = new Blackboard_js_1.Blackboard();
        _this.target = null;
        _this.path = [];
        _this.currentPathIndex = 0;
        return _this;
    }
    Agent.prototype.setPosition = function (x, y, z) {
        this.position = { x: x, y: y, z: z };
    };
    Agent.prototype.getPosition = function () {
        return __assign({}, this.position);
    };
    Agent.prototype.setVelocity = function (x, y, z) {
        this.velocity = { x: x, y: y, z: z };
    };
    Agent.prototype.getVelocity = function () {
        return __assign({}, this.velocity);
    };
    Agent.prototype.setRotation = function (x, y, z) {
        this.rotation = { x: x, y: y, z: z };
    };
    Agent.prototype.getRotation = function () {
        return __assign({}, this.rotation);
    };
    Agent.prototype.setSpeed = function (speed) {
        this.speed = Math.max(0, Math.min(speed, this.maxSpeed));
    };
    Agent.prototype.getSpeed = function () {
        return this.speed;
    };
    Agent.prototype.setMaxSpeed = function (maxSpeed) {
        this.maxSpeed = Math.max(0, maxSpeed);
    };
    Agent.prototype.getMaxSpeed = function () {
        return this.maxSpeed;
    };
    Agent.prototype.setAcceleration = function (acceleration) {
        this.acceleration = Math.max(0, acceleration);
    };
    Agent.prototype.getAcceleration = function () {
        return this.acceleration;
    };
    Agent.prototype.setBrain = function (brain) {
        this.brain = brain;
    };
    Agent.prototype.getBrain = function () {
        return this.brain;
    };
    Agent.prototype.setBlackboard = function (blackboard) {
        this.blackboard = blackboard;
    };
    Agent.prototype.getBlackboard = function () {
        return this.blackboard;
    };
    Agent.prototype.setTarget = function (target) {
        this.target = target;
    };
    Agent.prototype.getTarget = function () {
        return this.target;
    };
    Agent.prototype.setPath = function (path) {
        this.path = path;
        this.currentPathIndex = 0;
    };
    Agent.prototype.getPath = function () {
        return __spreadArray([], this.path, true);
    };
    Agent.prototype.getCurrentPathIndex = function () {
        return this.currentPathIndex;
    };
    Agent.prototype.moveToNextPathPoint = function () {
        if (this.currentPathIndex >= this.path.length) {
            return false;
        }
        this.currentPathIndex++;
        return this.currentPathIndex < this.path.length;
    };
    Agent.prototype.onUpdate = function (deltaTime) {
        if (this.state !== AI_js_1.AIState.Active) {
            return;
        }
        this.brain.think(deltaTime);
        this.updateMovement(deltaTime);
    };
    Agent.prototype.updateMovement = function (deltaTime) {
        if (this.path.length === 0 || this.currentPathIndex >= this.path.length) {
            return;
        }
        var targetPoint = this.path[this.currentPathIndex];
        var dx = targetPoint.x - this.position.x;
        var dy = targetPoint.y - this.position.y;
        var dz = targetPoint.z - this.position.z;
        var distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (distance < 0.1) {
            this.currentPathIndex++;
            return;
        }
        var direction = {
            x: dx / distance,
            y: dy / distance,
            z: dz / distance
        };
        this.velocity = {
            x: direction.x * this.speed,
            y: direction.y * this.speed,
            z: direction.z * this.speed
        };
        this.position.x += this.velocity.x * deltaTime;
        this.position.y += this.velocity.y * deltaTime;
        this.position.z += this.velocity.z * deltaTime;
    };
    Agent.prototype.clone = function () {
        var clone = new Agent(this.id, this.name);
        clone.position = __assign({}, this.position);
        clone.velocity = __assign({}, this.velocity);
        clone.rotation = __assign({}, this.rotation);
        clone.speed = this.speed;
        clone.maxSpeed = this.maxSpeed;
        clone.acceleration = this.acceleration;
        clone.brain = this.brain.clone();
        clone.blackboard = this.blackboard.clone();
        clone.target = this.target;
        clone.path = __spreadArray([], this.path, true);
        clone.currentPathIndex = this.currentPathIndex;
        return clone;
    };
    return Agent;
}(AI_js_1.AI));
exports.Agent = Agent;
