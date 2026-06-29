"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimatorParameter = exports.AnimatorParameterType = void 0;
var AnimatorParameterType;
(function (AnimatorParameterType) {
    AnimatorParameterType["Bool"] = "bool";
    AnimatorParameterType["Int"] = "int";
    AnimatorParameterType["Float"] = "float";
    AnimatorParameterType["Trigger"] = "trigger";
})(AnimatorParameterType || (exports.AnimatorParameterType = AnimatorParameterType = {}));
var AnimatorParameter = /** @class */ (function () {
    function AnimatorParameter(name, type) {
        this.name = name;
        this.type = type;
        this.boolValue = false;
        this.intValue = 0;
        this.floatValue = 0;
        this.triggerValue = false;
    }
    AnimatorParameter.prototype.setBool = function (value) {
        if (this.type === AnimatorParameterType.Bool) {
            this.boolValue = value;
        }
    };
    AnimatorParameter.prototype.getBool = function () {
        return this.boolValue;
    };
    AnimatorParameter.prototype.setInt = function (value) {
        if (this.type === AnimatorParameterType.Int) {
            this.intValue = value;
        }
    };
    AnimatorParameter.prototype.getInt = function () {
        return this.intValue;
    };
    AnimatorParameter.prototype.setFloat = function (value) {
        if (this.type === AnimatorParameterType.Float) {
            this.floatValue = value;
        }
    };
    AnimatorParameter.prototype.getFloat = function () {
        return this.floatValue;
    };
    AnimatorParameter.prototype.setTrigger = function () {
        if (this.type === AnimatorParameterType.Trigger) {
            this.triggerValue = true;
        }
    };
    AnimatorParameter.prototype.resetTrigger = function () {
        if (this.type === AnimatorParameterType.Trigger) {
            this.triggerValue = false;
        }
    };
    AnimatorParameter.prototype.getTrigger = function () {
        return this.triggerValue;
    };
    AnimatorParameter.prototype.clone = function () {
        var clone = new AnimatorParameter(this.name, this.type);
        clone.boolValue = this.boolValue;
        clone.intValue = this.intValue;
        clone.floatValue = this.floatValue;
        clone.triggerValue = this.triggerValue;
        return clone;
    };
    return AnimatorParameter;
}());
exports.AnimatorParameter = AnimatorParameter;
