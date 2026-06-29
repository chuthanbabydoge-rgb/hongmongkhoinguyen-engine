"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.AnimationRecorder = void 0;
var events_1 = require("events");
var AnimationClip_js_1 = require("./AnimationClip.js");
var AnimationCurve_js_1 = require("./AnimationCurve.js");
var AnimationTrack_js_1 = require("./AnimationTrack.js");
var AnimationRecorder = /** @class */ (function (_super) {
    __extends(AnimationRecorder, _super);
    function AnimationRecorder() {
        var _this = _super.call(this) || this;
        _this.isRecording = false;
        _this.recordedFrames = [];
        _this.startTime = 0;
        _this.sampleRate = 60;
        _this.boneNames = [];
        return _this;
    }
    AnimationRecorder.prototype.startRecording = function (boneNames) {
        this.boneNames = boneNames;
        this.isRecording = true;
        this.recordedFrames = [];
        this.startTime = Date.now();
        this.emit("start");
    };
    AnimationRecorder.prototype.stopRecording = function () {
        this.isRecording = false;
        this.emit("stop");
    };
    AnimationRecorder.prototype.isRecordingAnimation = function () {
        return this.isRecording;
    };
    AnimationRecorder.prototype.recordFrame = function (pose) {
        if (!this.isRecording) {
            return;
        }
        var frame = {
            time: Date.now() - this.startTime,
            pose: pose.clone()
        };
        this.recordedFrames.push(frame);
        this.emit("frame", frame);
    };
    AnimationRecorder.prototype.setSampleRate = function (rate) {
        this.sampleRate = Math.max(1, rate);
    };
    AnimationRecorder.prototype.getSampleRate = function () {
        return this.sampleRate;
    };
    AnimationRecorder.prototype.getFrameCount = function () {
        return this.recordedFrames.length;
    };
    AnimationRecorder.prototype.getRecordedFrames = function () {
        return __spreadArray([], this.recordedFrames, true);
    };
    AnimationRecorder.prototype.clearRecording = function () {
        this.recordedFrames = [];
        this.emit("clear");
    };
    AnimationRecorder.prototype.generateClip = function (name) {
        if (this.recordedFrames.length === 0) {
            return null;
        }
        var clip = new AnimationClip_js_1.AnimationClip(name, name, 1);
        var duration = this.recordedFrames[this.recordedFrames.length - 1].time / 1000;
        for (var _i = 0, _a = this.boneNames; _i < _a.length; _i++) {
            var boneName = _a[_i];
            var positionTrack = this.createTrack(boneName, AnimationTrack_js_1.TrackType.Position);
            var rotationTrack = this.createTrack(boneName, AnimationTrack_js_1.TrackType.Rotation);
            var scaleTrack = this.createTrack(boneName, AnimationTrack_js_1.TrackType.Scale);
            for (var _b = 0, _c = this.recordedFrames; _b < _c.length; _b++) {
                var frame = _c[_b];
                var transform = frame.pose.getBoneTransform(boneName);
                if (transform) {
                    var time = frame.time / 1000;
                    var posKeyframe = new AnimationCurve_js_1.Keyframe(time, transform.position.x);
                    var posCurve = new AnimationCurve_js_1.AnimationCurve();
                    posCurve.addKeyframe(posKeyframe);
                    positionTrack.addCurve("x", posCurve);
                    var rotKeyframe = new AnimationCurve_js_1.Keyframe(time, transform.rotation.w);
                    var rotCurve = new AnimationCurve_js_1.AnimationCurve();
                    rotCurve.addKeyframe(rotKeyframe);
                    rotationTrack.addCurve("w", rotCurve);
                    var scaleKeyframe = new AnimationCurve_js_1.Keyframe(time, transform.scale.x);
                    var scaleCurve = new AnimationCurve_js_1.AnimationCurve();
                    scaleCurve.addKeyframe(scaleKeyframe);
                    scaleTrack.addCurve("x", scaleCurve);
                }
            }
        }
        clip.duration = duration;
        clip.loop = false;
        return clip;
    };
    AnimationRecorder.prototype.createTrack = function (boneName, type) {
        var track = new AnimationTrack_js_1.AnimationTrack(boneName, boneName, type);
        return track;
    };
    AnimationRecorder.prototype.saveRecording = function (filePath) {
        var clip = this.generateClip("RecordedAnimation");
        if (!clip) {
            return false;
        }
        return true;
    };
    AnimationRecorder.prototype.getRecordingInfo = function () {
        if (this.recordedFrames.length === 0) {
            return {
                duration: 0,
                frameCount: 0,
                sampleRate: this.sampleRate,
                boneCount: this.boneNames.length
            };
        }
        var duration = this.recordedFrames[this.recordedFrames.length - 1].time / 1000;
        return {
            duration: duration,
            frameCount: this.recordedFrames.length,
            sampleRate: this.sampleRate,
            boneCount: this.boneNames.length
        };
    };
    AnimationRecorder.prototype.clone = function () {
        var clone = new AnimationRecorder();
        clone.isRecording = this.isRecording;
        clone.recordedFrames = this.recordedFrames.map(function (f) { return ({
            time: f.time,
            pose: f.pose.clone()
        }); });
        clone.startTime = this.startTime;
        clone.sampleRate = this.sampleRate;
        clone.boneNames = __spreadArray([], this.boneNames, true);
        return clone;
    };
    return AnimationRecorder;
}(events_1.EventEmitter));
exports.AnimationRecorder = AnimationRecorder;
