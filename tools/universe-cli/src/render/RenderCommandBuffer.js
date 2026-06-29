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
exports.RenderCommandBuffer = void 0;
var RenderCommandBuffer = /** @class */ (function () {
    function RenderCommandBuffer() {
        this.commands = [];
        this.recording = false;
    }
    RenderCommandBuffer.prototype.begin = function () {
        this.recording = true;
        this.commands = [];
    };
    RenderCommandBuffer.prototype.end = function () {
        this.recording = false;
    };
    RenderCommandBuffer.prototype.record = function (command) {
        if (!this.recording) {
            throw new Error("Command buffer is not recording");
        }
        this.commands.push(command);
    };
    RenderCommandBuffer.prototype.submit = function () {
        var commands = __spreadArray([], this.commands, true);
        this.commands = [];
        return commands;
    };
    RenderCommandBuffer.prototype.clear = function () {
        this.commands = [];
    };
    RenderCommandBuffer.prototype.execute = function () {
        for (var _i = 0, _a = this.commands; _i < _a.length; _i++) {
            var command = _a[_i];
            // Placeholder for command execution
        }
    };
    RenderCommandBuffer.prototype.getCommands = function () {
        return __spreadArray([], this.commands, true);
    };
    RenderCommandBuffer.prototype.isEmpty = function () {
        return this.commands.length === 0;
    };
    RenderCommandBuffer.prototype.isRecording = function () {
        return this.recording;
    };
    return RenderCommandBuffer;
}());
exports.RenderCommandBuffer = RenderCommandBuffer;
