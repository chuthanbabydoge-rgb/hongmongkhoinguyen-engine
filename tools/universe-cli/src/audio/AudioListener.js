"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioListener = exports.ListenerType = void 0;
var ListenerType;
(function (ListenerType) {
    ListenerType["Main"] = "main";
    ListenerType["Additional"] = "additional";
    ListenerType["VR"] = "vr";
    ListenerType["XR"] = "xr";
})(ListenerType || (exports.ListenerType = ListenerType = {}));
var AudioListener = /** @class */ (function () {
    function AudioListener(id, type) {
        if (type === void 0) { type = ListenerType.Main; }
        this.id = id;
        this.type = type;
        this.position = { x: 0, y: 0, z: 0 };
        this.forward = { x: 0, y: 0, z: -1 };
        this.up = { x: 0, y: 1, z: 0 };
        this.velocity = { x: 0, y: 0, z: 0 };
        this.enabled = true;
        this.priority = 0;
    }
    AudioListener.prototype.setPosition = function (x, y, z) {
        this.position = { x: x, y: y, z: z };
    };
    AudioListener.prototype.getPosition = function () {
        return __assign({}, this.position);
    };
    AudioListener.prototype.setOrientation = function (forward, up) {
        this.forward = __assign({}, forward);
        this.up = __assign({}, up);
    };
    AudioListener.prototype.getForward = function () {
        return __assign({}, this.forward);
    };
    AudioListener.prototype.getUp = function () {
        return __assign({}, this.up);
    };
    AudioListener.prototype.setVelocity = function (x, y, z) {
        this.velocity = { x: x, y: y, z: z };
    };
    AudioListener.prototype.getVelocity = function () {
        return __assign({}, this.velocity);
    };
    AudioListener.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    AudioListener.prototype.isEnabled = function () {
        return this.enabled;
    };
    AudioListener.prototype.setPriority = function (priority) {
        this.priority = priority;
    };
    AudioListener.prototype.getPriority = function () {
        return this.priority;
    };
    AudioListener.prototype.clone = function () {
        var clone = new AudioListener(this.id, this.type);
        clone.position = __assign({}, this.position);
        clone.forward = __assign({}, this.forward);
        clone.up = __assign({}, this.up);
        clone.velocity = __assign({}, this.velocity);
        clone.enabled = this.enabled;
        clone.priority = this.priority;
        return clone;
    };
    return AudioListener;
}());
exports.AudioListener = AudioListener;
