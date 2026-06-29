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
exports.NavigationAgent = void 0;
var NavigationAgent = /** @class */ (function () {
    function NavigationAgent(id, owner) {
        this.id = id;
        this.owner = owner;
        this.navigationMesh = null;
        this.navigationGraph = null;
        this.currentPath = [];
        this.currentPathIndex = 0;
        this.speed = 5;
        this.acceleration = 10;
        this.stoppingDistance = 0.5;
        this.enabled = true;
    }
    NavigationAgent.prototype.setNavigationMesh = function (mesh) {
        this.navigationMesh = mesh;
    };
    NavigationAgent.prototype.getNavigationMesh = function () {
        return this.navigationMesh;
    };
    NavigationAgent.prototype.setNavigationGraph = function (graph) {
        this.navigationGraph = graph;
    };
    NavigationAgent.prototype.getNavigationGraph = function () {
        return this.navigationGraph;
    };
    NavigationAgent.prototype.setPath = function (path) {
        this.currentPath = path;
        this.currentPathIndex = 0;
    };
    NavigationAgent.prototype.getPath = function () {
        return __spreadArray([], this.currentPath, true);
    };
    NavigationAgent.prototype.getCurrentPathIndex = function () {
        return this.currentPathIndex;
    };
    NavigationAgent.prototype.setSpeed = function (speed) {
        this.speed = Math.max(0, speed);
    };
    NavigationAgent.prototype.getSpeed = function () {
        return this.speed;
    };
    NavigationAgent.prototype.setAcceleration = function (acceleration) {
        this.acceleration = Math.max(0, acceleration);
    };
    NavigationAgent.prototype.getAcceleration = function () {
        return this.acceleration;
    };
    NavigationAgent.prototype.setStoppingDistance = function (distance) {
        this.stoppingDistance = Math.max(0, distance);
    };
    NavigationAgent.prototype.getStoppingDistance = function () {
        return this.stoppingDistance;
    };
    NavigationAgent.prototype.calculatePath = function (target) {
        if (!this.navigationGraph) {
            return [];
        }
        var startNode = this.findNearestNode(this.owner.getPosition());
        var endNode = this.findNearestNode(target);
        if (!startNode || !endNode) {
            return [];
        }
        return this.findPath(startNode, endNode);
    };
    NavigationAgent.prototype.findNearestNode = function (position) {
        if (!this.navigationGraph) {
            return null;
        }
        var nearestNode = null;
        var nearestDistance = Infinity;
        for (var _i = 0, _a = this.navigationGraph.getNodes(); _i < _a.length; _i++) {
            var node = _a[_i];
            var distance = this.calculateDistance(position, node.getPosition());
            if (distance < nearestDistance) {
                nearestDistance = distance;
                nearestNode = node;
            }
        }
        return nearestNode;
    };
    NavigationAgent.prototype.findPath = function (startNode, endNode) {
        return [];
    };
    NavigationAgent.prototype.calculateDistance = function (a, b) {
        var dx = a.x - b.x;
        var dy = a.y - b.y;
        var dz = a.z - b.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    };
    NavigationAgent.prototype.update = function (deltaTime) {
        if (!this.enabled || this.currentPath.length === 0) {
            return;
        }
        if (this.currentPathIndex >= this.currentPath.length) {
            return;
        }
        var targetPoint = this.currentPath[this.currentPathIndex];
        var currentPosition = this.owner.getPosition();
        var distance = this.calculateDistance(currentPosition, targetPoint);
        if (distance < this.stoppingDistance) {
            this.currentPathIndex++;
            return;
        }
        var direction = {
            x: targetPoint.x - currentPosition.x,
            y: targetPoint.y - currentPosition.y,
            z: targetPoint.z - currentPosition.z
        };
        var length = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
        var normalizedDirection = {
            x: direction.x / length,
            y: direction.y / length,
            z: direction.z / length
        };
        var velocity = {
            x: normalizedDirection.x * this.speed,
            y: normalizedDirection.y * this.speed,
            z: normalizedDirection.z * this.speed
        };
        this.owner.setPosition(currentPosition.x + velocity.x * deltaTime, currentPosition.y + velocity.y * deltaTime, currentPosition.z + velocity.z * deltaTime);
    };
    NavigationAgent.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    NavigationAgent.prototype.isEnabled = function () {
        return this.enabled;
    };
    NavigationAgent.prototype.clone = function () {
        var clone = new NavigationAgent(this.id, this.owner);
        clone.navigationMesh = this.navigationMesh ? this.navigationMesh.clone() : null;
        clone.navigationGraph = this.navigationGraph ? this.navigationGraph.clone() : null;
        clone.currentPath = __spreadArray([], this.currentPath, true);
        clone.currentPathIndex = this.currentPathIndex;
        clone.speed = this.speed;
        clone.acceleration = this.acceleration;
        clone.stoppingDistance = this.stoppingDistance;
        clone.enabled = this.enabled;
        return clone;
    };
    return NavigationAgent;
}());
exports.NavigationAgent = NavigationAgent;
