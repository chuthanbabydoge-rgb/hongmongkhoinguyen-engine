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
exports.CrowdManager = void 0;
var CrowdManager = /** @class */ (function () {
    function CrowdManager(id, name, maxAgents) {
        if (maxAgents === void 0) { maxAgents = 100; }
        this.id = id;
        this.name = name;
        this.agents = [];
        this.enabled = true;
        this.maxAgents = maxAgents;
        this.separationRadius = 2;
        this.separationWeight = 1.5;
        this.cohesionRadius = 5;
        this.cohesionWeight = 1;
        this.alignmentRadius = 5;
        this.alignmentWeight = 1;
    }
    CrowdManager.prototype.addAgent = function (agent) {
        if (this.agents.length < this.maxAgents) {
            this.agents.push(agent);
        }
    };
    CrowdManager.prototype.removeAgent = function (agent) {
        var index = this.agents.indexOf(agent);
        if (index > -1) {
            this.agents.splice(index, 1);
        }
    };
    CrowdManager.prototype.getAgents = function () {
        return __spreadArray([], this.agents, true);
    };
    CrowdManager.prototype.getAgent = function (id) {
        return this.agents.find(function (a) { return a.id === id; }) || null;
    };
    CrowdManager.prototype.update = function (deltaTime) {
        if (!this.enabled) {
            return;
        }
        for (var _i = 0, _a = this.agents; _i < _a.length; _i++) {
            var agent = _a[_i];
            agent.update(deltaTime);
        }
        this.applyCrowdBehaviors(deltaTime);
    };
    CrowdManager.prototype.applyCrowdBehaviors = function (deltaTime) {
        for (var _i = 0, _a = this.agents; _i < _a.length; _i++) {
            var agent = _a[_i];
            var separation = this.calculateSeparation(agent);
            var cohesion = this.calculateCohesion(agent);
            var alignment = this.calculateAlignment(agent);
            agent.applyCrowdForce(separation, cohesion, alignment);
        }
    };
    CrowdManager.prototype.calculateSeparation = function (agent) {
        var force = { x: 0, y: 0, z: 0 };
        var position = agent.getPosition();
        for (var _i = 0, _a = this.agents; _i < _a.length; _i++) {
            var other = _a[_i];
            if (other === agent) {
                continue;
            }
            var otherPosition = other.getPosition();
            var distance = this.calculateDistance(position, otherPosition);
            if (distance < this.separationRadius && distance > 0) {
                var direction = {
                    x: position.x - otherPosition.x,
                    y: position.y - otherPosition.y,
                    z: position.z - otherPosition.z
                };
                var length_1 = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
                var normalized = {
                    x: direction.x / length_1,
                    y: direction.y / length_1,
                    z: direction.z / length_1
                };
                force.x += normalized.x / distance;
                force.y += normalized.y / distance;
                force.z += normalized.z / distance;
            }
        }
        return {
            x: force.x * this.separationWeight,
            y: force.y * this.separationWeight,
            z: force.z * this.separationWeight
        };
    };
    CrowdManager.prototype.calculateCohesion = function (agent) {
        var center = { x: 0, y: 0, z: 0 };
        var count = 0;
        var position = agent.getPosition();
        for (var _i = 0, _a = this.agents; _i < _a.length; _i++) {
            var other = _a[_i];
            if (other === agent) {
                continue;
            }
            var otherPosition = other.getPosition();
            var distance = this.calculateDistance(position, otherPosition);
            if (distance < this.cohesionRadius) {
                center.x += otherPosition.x;
                center.y += otherPosition.y;
                center.z += otherPosition.z;
                count++;
            }
        }
        if (count === 0) {
            return { x: 0, y: 0, z: 0 };
        }
        center.x /= count;
        center.y /= count;
        center.z /= count;
        var direction = {
            x: center.x - position.x,
            y: center.y - position.y,
            z: center.z - position.z
        };
        var length = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
        var normalized = {
            x: direction.x / length,
            y: direction.y / length,
            z: direction.z / length
        };
        return {
            x: normalized.x * this.cohesionWeight,
            y: normalized.y * this.cohesionWeight,
            z: normalized.z * this.cohesionWeight
        };
    };
    CrowdManager.prototype.calculateAlignment = function (agent) {
        var averageVelocity = { x: 0, y: 0, z: 0 };
        var count = 0;
        var position = agent.getPosition();
        for (var _i = 0, _a = this.agents; _i < _a.length; _i++) {
            var other = _a[_i];
            if (other === agent) {
                continue;
            }
            var otherPosition = other.getPosition();
            var distance = this.calculateDistance(position, otherPosition);
            if (distance < this.alignmentRadius) {
                var velocity = other.getVelocity();
                averageVelocity.x += velocity.x;
                averageVelocity.y += velocity.y;
                averageVelocity.z += velocity.z;
                count++;
            }
        }
        if (count === 0) {
            return { x: 0, y: 0, z: 0 };
        }
        averageVelocity.x /= count;
        averageVelocity.y /= count;
        averageVelocity.z /= count;
        var length = Math.sqrt(averageVelocity.x * averageVelocity.x + averageVelocity.y * averageVelocity.y + averageVelocity.z * averageVelocity.z);
        var normalized = {
            x: averageVelocity.x / length,
            y: averageVelocity.y / length,
            z: averageVelocity.z / length
        };
        return {
            x: normalized.x * this.alignmentWeight,
            y: normalized.y * this.alignmentWeight,
            z: normalized.z * this.alignmentWeight
        };
    };
    CrowdManager.prototype.calculateDistance = function (a, b) {
        var dx = a.x - b.x;
        var dy = a.y - b.y;
        var dz = a.z - b.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    };
    CrowdManager.prototype.setMaxAgents = function (max) {
        this.maxAgents = Math.max(1, max);
    };
    CrowdManager.prototype.getMaxAgents = function () {
        return this.maxAgents;
    };
    CrowdManager.prototype.setSeparationRadius = function (radius) {
        this.separationRadius = Math.max(0, radius);
    };
    CrowdManager.prototype.getSeparationRadius = function () {
        return this.separationRadius;
    };
    CrowdManager.prototype.setSeparationWeight = function (weight) {
        this.separationWeight = Math.max(0, weight);
    };
    CrowdManager.prototype.getSeparationWeight = function () {
        return this.separationWeight;
    };
    CrowdManager.prototype.setCohesionRadius = function (radius) {
        this.cohesionRadius = Math.max(0, radius);
    };
    CrowdManager.prototype.getCohesionRadius = function () {
        return this.cohesionRadius;
    };
    CrowdManager.prototype.setCohesionWeight = function (weight) {
        this.cohesionWeight = Math.max(0, weight);
    };
    CrowdManager.prototype.getCohesionWeight = function () {
        return this.cohesionWeight;
    };
    CrowdManager.prototype.setAlignmentRadius = function (radius) {
        this.alignmentRadius = Math.max(0, radius);
    };
    CrowdManager.prototype.getAlignmentRadius = function () {
        return this.alignmentRadius;
    };
    CrowdManager.prototype.setAlignmentWeight = function (weight) {
        this.alignmentWeight = Math.max(0, weight);
    };
    CrowdManager.prototype.getAlignmentWeight = function () {
        return this.alignmentWeight;
    };
    CrowdManager.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    CrowdManager.prototype.isEnabled = function () {
        return this.enabled;
    };
    CrowdManager.prototype.clone = function () {
        var clone = new CrowdManager(this.id, this.name, this.maxAgents);
        clone.agents = this.agents.map(function (a) { return a.clone(); });
        clone.enabled = this.enabled;
        clone.separationRadius = this.separationRadius;
        clone.separationWeight = this.separationWeight;
        clone.cohesionRadius = this.cohesionRadius;
        clone.cohesionWeight = this.cohesionWeight;
        clone.alignmentRadius = this.alignmentRadius;
        clone.alignmentWeight = this.alignmentWeight;
        return clone;
    };
    return CrowdManager;
}());
exports.CrowdManager = CrowdManager;
