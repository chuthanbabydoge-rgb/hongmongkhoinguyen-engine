"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AI = exports.AIPriority = exports.AIState = exports.AIType = void 0;
var AIType;
(function (AIType) {
    AIType["BehaviorTree"] = "behavior_tree";
    AIType["StateMachine"] = "state_machine";
    AIType["UtilityAI"] = "utility_ai";
    AIType["GOAP"] = "goap";
    AIType["Navigation"] = "navigation";
    AIType["Steering"] = "steering";
    AIType["Crowd"] = "crowd";
    AIType["Perception"] = "perception";
    AIType["Custom"] = "custom";
})(AIType || (exports.AIType = AIType = {}));
var AIState;
(function (AIState) {
    AIState["Idle"] = "idle";
    AIState["Active"] = "active";
    AIState["Paused"] = "paused";
    AIState["Stopped"] = "stopped";
    AIState["Error"] = "error";
})(AIState || (exports.AIState = AIState = {}));
var AIPriority;
(function (AIPriority) {
    AIPriority[AIPriority["Critical"] = 0] = "Critical";
    AIPriority[AIPriority["High"] = 1] = "High";
    AIPriority[AIPriority["Medium"] = 2] = "Medium";
    AIPriority[AIPriority["Low"] = 3] = "Low";
    AIPriority[AIPriority["Background"] = 4] = "Background";
})(AIPriority || (exports.AIPriority = AIPriority = {}));
var AI = /** @class */ (function () {
    function AI(id, name, type) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.state = AIState.Idle;
        this.priority = AIPriority.Medium;
        this.enabled = true;
        this.updateInterval = 0.016; // 60 FPS default
        this.lastUpdateTime = 0;
    }
    AI.prototype.start = function () {
        if (this.enabled) {
            this.state = AIState.Active;
        }
    };
    AI.prototype.stop = function () {
        this.state = AIState.Stopped;
    };
    AI.prototype.pause = function () {
        if (this.state === AIState.Active) {
            this.state = AIState.Paused;
        }
    };
    AI.prototype.resume = function () {
        if (this.state === AIState.Paused) {
            this.state = AIState.Active;
        }
    };
    AI.prototype.update = function (deltaTime) {
        if (!this.enabled || this.state !== AIState.Active) {
            return;
        }
        var currentTime = Date.now();
        if (currentTime - this.lastUpdateTime < this.updateInterval * 1000) {
            return;
        }
        this.lastUpdateTime = currentTime;
        this.onUpdate(deltaTime);
    };
    AI.prototype.onUpdate = function (deltaTime) {
        // Override in subclasses
    };
    AI.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
        if (!enabled) {
            this.stop();
        }
    };
    AI.prototype.isEnabled = function () {
        return this.enabled;
    };
    AI.prototype.setPriority = function (priority) {
        this.priority = priority;
    };
    AI.prototype.getPriority = function () {
        return this.priority;
    };
    AI.prototype.setUpdateInterval = function (interval) {
        this.updateInterval = Math.max(0.001, interval);
    };
    AI.prototype.getUpdateInterval = function () {
        return this.updateInterval;
    };
    AI.prototype.getState = function () {
        return this.state;
    };
    AI.prototype.clone = function () {
        var clone = new AI(this.id, this.name, this.type);
        clone.state = this.state;
        clone.priority = this.priority;
        clone.enabled = this.enabled;
        clone.updateInterval = this.updateInterval;
        return clone;
    };
    return AI;
}());
exports.AI = AI;
