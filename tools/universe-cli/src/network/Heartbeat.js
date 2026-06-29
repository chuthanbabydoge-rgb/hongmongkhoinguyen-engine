"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Heartbeat = void 0;
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var Heartbeat = /** @class */ (function () {
    function Heartbeat(interval) {
        if (interval === void 0) { interval = 1000; }
        this.interval = 1000;
        this.lastHeartbeat = 0;
        this.running = false;
        this.interval = interval;
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    Heartbeat.prototype.start = function () {
        this.running = true;
        this.lastHeartbeat = Date.now();
        this.logger.info("Heartbeat started");
    };
    Heartbeat.prototype.stop = function () {
        this.running = false;
        this.logger.info("Heartbeat stopped");
    };
    Heartbeat.prototype.isRunning = function () {
        return this.running;
    };
    Heartbeat.prototype.tick = function (deltaTime) {
        if (!this.running) {
            return;
        }
        var now = Date.now();
        if (now - this.lastHeartbeat >= this.interval) {
            this.sendHeartbeat();
            this.lastHeartbeat = now;
        }
    };
    Heartbeat.prototype.sendHeartbeat = function () {
        this.logger.debug("Sending heartbeat");
    };
    Heartbeat.prototype.setInterval = function (interval) {
        this.interval = interval;
        this.logger.info("Heartbeat interval set to ".concat(interval, "ms"));
    };
    Heartbeat.prototype.getInterval = function () {
        return this.interval;
    };
    return Heartbeat;
}());
exports.Heartbeat = Heartbeat;
