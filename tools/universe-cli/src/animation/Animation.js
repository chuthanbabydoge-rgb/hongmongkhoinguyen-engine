"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Animation = exports.AnimationState = exports.AnimationType = void 0;
var AnimationType;
(function (AnimationType) {
    AnimationType["Clip"] = "clip";
    AnimationType["Loop"] = "loop";
    AnimationType["OneShot"] = "one_shot";
    AnimationType["Additive"] = "additive";
    AnimationType["Override"] = "override";
    AnimationType["BlendSpace"] = "blend_space";
    AnimationType["Timeline"] = "timeline";
    AnimationType["Cutscene"] = "cutscene";
    AnimationType["Procedural"] = "procedural";
    AnimationType["RuntimeGenerated"] = "runtime_generated";
})(AnimationType || (exports.AnimationType = AnimationType = {}));
var AnimationState;
(function (AnimationState) {
    AnimationState["Stopped"] = "stopped";
    AnimationState["Playing"] = "playing";
    AnimationState["Paused"] = "paused";
    AnimationState["Blending"] = "blending";
    AnimationState["Fading"] = "fading";
})(AnimationState || (exports.AnimationState = AnimationState = {}));
var Animation = /** @class */ (function () {
    function Animation(id, name, type, duration) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.duration = duration;
        this.state = AnimationState.Stopped;
        this.speed = 1.0;
        this.weight = 1.0;
        this.loop = false;
        this.priority = 0;
    }
    Animation.prototype.play = function () {
        this.state = AnimationState.Playing;
    };
    Animation.prototype.pause = function () {
        this.state = AnimationState.Paused;
    };
    Animation.prototype.resume = function () {
        if (this.state === AnimationState.Paused) {
            this.state = AnimationState.Playing;
        }
    };
    Animation.prototype.stop = function () {
        this.state = AnimationState.Stopped;
    };
    Animation.prototype.setSpeed = function (speed) {
        this.speed = Math.max(0, speed);
    };
    Animation.prototype.setWeight = function (weight) {
        this.weight = Math.max(0, Math.min(1, weight));
    };
    Animation.prototype.setLoop = function (loop) {
        this.loop = loop;
    };
    Animation.prototype.setPriority = function (priority) {
        this.priority = priority;
    };
    Animation.prototype.isPlaying = function () {
        return this.state === AnimationState.Playing;
    };
    Animation.prototype.isPaused = function () {
        return this.state === AnimationState.Paused;
    };
    Animation.prototype.isStopped = function () {
        return this.state === AnimationState.Stopped;
    };
    Animation.prototype.clone = function () {
        var clone = new Animation(this.id, this.name, this.type, this.duration);
        clone.state = this.state;
        clone.speed = this.speed;
        clone.weight = this.weight;
        clone.loop = this.loop;
        clone.priority = this.priority;
        return clone;
    };
    return Animation;
}());
exports.Animation = Animation;
