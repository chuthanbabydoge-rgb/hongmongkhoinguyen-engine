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
exports.AnimationEvent = exports.AnimationEventType = void 0;
var AnimationEventType;
(function (AnimationEventType) {
    AnimationEventType["Footstep"] = "footstep";
    AnimationEventType["Attack"] = "attack";
    AnimationEventType["Sound"] = "sound";
    AnimationEventType["Particle"] = "particle";
    AnimationEventType["Script"] = "script";
    AnimationEventType["Custom"] = "custom";
})(AnimationEventType || (exports.AnimationEventType = AnimationEventType = {}));
var AnimationEvent = /** @class */ (function () {
    function AnimationEvent(time, type, functionName, parameters) {
        if (functionName === void 0) { functionName = ""; }
        if (parameters === void 0) { parameters = []; }
        this.time = time;
        this.type = type;
        this.functionName = functionName;
        this.parameters = parameters;
        this.intParameter = 0;
        this.floatParameter = 0;
        this.stringParameter = "";
        this.objectReference = "";
    }
    AnimationEvent.prototype.setIntParameter = function (value) {
        this.intParameter = value;
    };
    AnimationEvent.prototype.setFloatParameter = function (value) {
        this.floatParameter = value;
    };
    AnimationEvent.prototype.setStringParameter = function (value) {
        this.stringParameter = value;
    };
    AnimationEvent.prototype.setObjectReference = function (value) {
        this.objectReference = value;
    };
    AnimationEvent.prototype.clone = function () {
        var clone = new AnimationEvent(this.time, this.type, this.functionName, __spreadArray([], this.parameters, true));
        clone.intParameter = this.intParameter;
        clone.floatParameter = this.floatParameter;
        clone.stringParameter = this.stringParameter;
        clone.objectReference = this.objectReference;
        return clone;
    };
    return AnimationEvent;
}());
exports.AnimationEvent = AnimationEvent;
