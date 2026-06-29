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
exports.AIManager = void 0;
var AIScheduler_js_1 = require("./AIScheduler.js");
var AIRegistry_js_1 = require("./AIRegistry.js");
var AIFactory_js_1 = require("./AIFactory.js");
var AIManager = /** @class */ (function () {
    function AIManager() {
        this.agents = [];
        this.scheduler = new AIScheduler_js_1.AIScheduler();
        this.registry = AIRegistry_js_1.AIRegistry.getInstance();
        this.factory = AIFactory_js_1.AIFactory.getInstance();
        this.enabled = true;
    }
    AIManager.getInstance = function () {
        if (!AIManager.instance) {
            AIManager.instance = new AIManager();
        }
        return AIManager.instance;
    };
    AIManager.prototype.addAgent = function (agent) {
        this.agents.push(agent);
        this.scheduler.addAgent(agent);
    };
    AIManager.prototype.removeAgent = function (agent) {
        var index = this.agents.indexOf(agent);
        if (index > -1) {
            this.agents.splice(index, 1);
            this.scheduler.removeAgent(agent);
        }
    };
    AIManager.prototype.getAgents = function () {
        return __spreadArray([], this.agents, true);
    };
    AIManager.prototype.getAgent = function (id) {
        return this.agents.find(function (a) { return a.id === id; }) || null;
    };
    AIManager.prototype.update = function (deltaTime) {
        if (!this.enabled) {
            return;
        }
        this.scheduler.update(deltaTime);
    };
    AIManager.prototype.start = function () {
        this.enabled = true;
        for (var _i = 0, _a = this.agents; _i < _a.length; _i++) {
            var agent = _a[_i];
            agent.start();
        }
    };
    AIManager.prototype.stop = function () {
        this.enabled = false;
        for (var _i = 0, _a = this.agents; _i < _a.length; _i++) {
            var agent = _a[_i];
            agent.stop();
        }
    };
    AIManager.prototype.pause = function () {
        this.scheduler.pause();
    };
    AIManager.prototype.resume = function () {
        this.scheduler.resume();
    };
    AIManager.prototype.getScheduler = function () {
        return this.scheduler;
    };
    AIManager.prototype.getRegistry = function () {
        return this.registry;
    };
    AIManager.prototype.getFactory = function () {
        return this.factory;
    };
    AIManager.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    AIManager.prototype.isEnabled = function () {
        return this.enabled;
    };
    AIManager.prototype.clear = function () {
        this.agents = [];
        this.scheduler.clear();
    };
    return AIManager;
}());
exports.AIManager = AIManager;
