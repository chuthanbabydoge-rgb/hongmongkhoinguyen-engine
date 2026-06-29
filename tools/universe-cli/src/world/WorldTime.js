"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldTime = void 0;
var WorldTime = /** @class */ (function () {
    function WorldTime() {
        this.hours = 0;
        this.minutes = 0;
        this.seconds = 0;
        this.speed = 1.0;
    }
    WorldTime.prototype.setTime = function (hours, minutes, seconds) {
        this.hours = hours;
        this.minutes = minutes;
        this.seconds = seconds;
    };
    WorldTime.prototype.getTime = function () {
        return { hours: this.hours, minutes: this.minutes, seconds: this.seconds };
    };
    WorldTime.prototype.setSpeed = function (speed) {
        this.speed = speed;
    };
    WorldTime.prototype.getSpeed = function () {
        return this.speed;
    };
    WorldTime.prototype.getTimeOfDay = function () {
        if (this.hours >= 5 && this.hours < 8)
            return "sunrise";
        if (this.hours >= 8 && this.hours < 12)
            return "morning";
        if (this.hours >= 12 && this.hours < 17)
            return "noon";
        if (this.hours >= 17 && this.hours < 20)
            return "evening";
        return "night";
    };
    WorldTime.prototype.update = function (deltaTime) {
        this.seconds += deltaTime * this.speed;
        if (this.seconds >= 60) {
            this.seconds = 0;
            this.minutes++;
            if (this.minutes >= 60) {
                this.minutes = 0;
                this.hours++;
                if (this.hours >= 24) {
                    this.hours = 0;
                }
            }
        }
    };
    return WorldTime;
}());
exports.WorldTime = WorldTime;
