"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemorySensor = exports.MemoryEntry = void 0;
var MemoryEntry = /** @class */ (function () {
    function MemoryEntry(agent, position, lastSeenTime, confidence) {
        if (confidence === void 0) { confidence = 1; }
        this.agent = agent;
        this.position = position;
        this.lastSeenTime = lastSeenTime;
        this.confidence = confidence;
    }
    return MemoryEntry;
}());
exports.MemoryEntry = MemoryEntry;
var MemorySensor = /** @class */ (function () {
    function MemorySensor(owner, memoryDuration) {
        if (memoryDuration === void 0) { memoryDuration = 30; }
        this.owner = owner;
        this.memories = [];
        this.memoryDuration = memoryDuration;
        this.enabled = true;
    }
    MemorySensor.prototype.update = function (deltaTime) {
        var _this = this;
        if (!this.enabled) {
            return;
        }
        var currentTime = Date.now() / 1000;
        this.memories = this.memories.filter(function (memory) {
            var age = currentTime - memory.lastSeenTime;
            return age < _this.memoryDuration;
        });
        for (var _i = 0, _a = this.memories; _i < _a.length; _i++) {
            var memory = _a[_i];
            var age = currentTime - memory.lastSeenTime;
            memory.confidence = Math.max(0, 1 - age / this.memoryDuration);
        }
    };
    MemorySensor.prototype.remember = function (agent) {
        if (!this.enabled) {
            return;
        }
        var existingMemory = this.memories.find(function (m) { return m.agent === agent; });
        var currentTime = Date.now() / 1000;
        if (existingMemory) {
            existingMemory.position = agent.getPosition();
            existingMemory.lastSeenTime = currentTime;
            existingMemory.confidence = 1;
        }
        else {
            this.memories.push(new MemoryEntry(agent, agent.getPosition(), currentTime, 1));
        }
    };
    MemorySensor.prototype.forget = function (agent) {
        var index = this.memories.findIndex(function (m) { return m.agent === agent; });
        if (index > -1) {
            this.memories.splice(index, 1);
        }
    };
    MemorySensor.prototype.getRememberedAgents = function () {
        return this.memories.map(function (m) { return m.agent; });
    };
    MemorySensor.prototype.getMemory = function (agent) {
        return this.memories.find(function (m) { return m.agent === agent; }) || null;
    };
    MemorySensor.prototype.setMemoryDuration = function (duration) {
        this.memoryDuration = Math.max(0, duration);
    };
    MemorySensor.prototype.getMemoryDuration = function () {
        return this.memoryDuration;
    };
    MemorySensor.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    MemorySensor.prototype.isEnabled = function () {
        return this.enabled;
    };
    MemorySensor.prototype.clone = function () {
        var clone = new MemorySensor(this.owner, this.memoryDuration);
        clone.memories = this.memories.map(function (m) { return new MemoryEntry(m.agent, m.position, m.lastSeenTime, m.confidence); });
        clone.enabled = this.enabled;
        return clone;
    };
    return MemorySensor;
}());
exports.MemorySensor = MemorySensor;
