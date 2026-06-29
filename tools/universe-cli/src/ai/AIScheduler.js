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
exports.AIScheduler = void 0;
var AIScheduler = /** @class */ (function () {
    function AIScheduler(timeBudget) {
        if (timeBudget === void 0) { timeBudget = 0.016; }
        this.agents = [];
        this.enabled = true;
        this.timeBudget = timeBudget;
        this.currentTime = 0;
    }
    AIScheduler.prototype.addAgent = function (agent) {
        if (!this.agents.includes(agent)) {
            this.agents.push(agent);
        }
    };
    AIScheduler.prototype.removeAgent = function (agent) {
        var index = this.agents.indexOf(agent);
        if (index > -1) {
            this.agents.splice(index, 1);
        }
    };
    AIScheduler.prototype.getAgents = function () {
        return __spreadArray([], this.agents, true);
    };
    AIScheduler.prototype.update = function (deltaTime) {
        if (!this.enabled) {
            return;
        }
        this.currentTime = 0;
        var sortedAgents = this.sortAgentsByPriority();
        for (var _i = 0, sortedAgents_1 = sortedAgents; _i < sortedAgents_1.length; _i++) {
            var agent = sortedAgents_1[_i];
            if (this.currentTime >= this.timeBudget) {
                break;
            }
            if (!agent.enabled) {
                continue;
            }
            var startTime = Date.now();
            agent.update(deltaTime);
            var elapsed = (Date.now() - startTime) / 1000;
            this.currentTime += elapsed;
        }
    };
    AIScheduler.prototype.sortAgentsByPriority = function () {
        return __spreadArray([], this.agents, true).sort(function (a, b) {
            return a.priority - b.priority;
        });
    };
    AIScheduler.prototype.setTimeBudget = function (budget) {
        this.timeBudget = Math.max(0, budget);
    };
    AIScheduler.prototype.getTimeBudget = function () {
        return this.timeBudget;
    };
    AIScheduler.prototype.getCurrentTime = function () {
        return this.currentTime;
    };
    AIScheduler.prototype.pause = function () {
        this.enabled = false;
    };
    AIScheduler.prototype.resume = function () {
        this.enabled = true;
    };
    AIScheduler.prototype.isPaused = function () {
        return !this.enabled;
    };
    AIScheduler.prototype.clear = function () {
        this.agents = [];
        this.currentTime = 0;
    };
    return AIScheduler;
}());
exports.AIScheduler = AIScheduler;
