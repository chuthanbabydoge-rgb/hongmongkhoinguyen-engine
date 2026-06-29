"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIContext = void 0;
var AIContext = /** @class */ (function () {
    function AIContext(agent, deltaTime) {
        if (deltaTime === void 0) { deltaTime = 0; }
        this.agent = agent;
        this.blackboard = agent.blackboard;
        this.deltaTime = deltaTime;
        this.currentTime = Date.now();
        this.userData = new Map();
    }
    AIContext.prototype.setAgent = function (agent) {
        this.agent = agent;
        this.blackboard = agent.blackboard;
    };
    AIContext.prototype.getAgent = function () {
        return this.agent;
    };
    AIContext.prototype.setDeltaTime = function (deltaTime) {
        this.deltaTime = deltaTime;
    };
    AIContext.prototype.getDeltaTime = function () {
        return this.deltaTime;
    };
    AIContext.prototype.setCurrentTime = function (time) {
        this.currentTime = time;
    };
    AIContext.prototype.getCurrentTime = function () {
        return this.currentTime;
    };
    AIContext.prototype.setUserData = function (key, value) {
        this.userData.set(key, value);
    };
    AIContext.prototype.getUserData = function (key) {
        return this.userData.get(key);
    };
    AIContext.prototype.hasUserData = function (key) {
        return this.userData.has(key);
    };
    AIContext.prototype.removeUserData = function (key) {
        this.userData.delete(key);
    };
    AIContext.prototype.clearUserData = function () {
        this.userData.clear();
    };
    AIContext.prototype.clone = function () {
        var clone = new AIContext(this.agent, this.deltaTime);
        clone.currentTime = this.currentTime;
        clone.userData = new Map(this.userData);
        return clone;
    };
    return AIContext;
}());
exports.AIContext = AIContext;
