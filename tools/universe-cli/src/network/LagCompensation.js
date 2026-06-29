"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LagCompensation = void 0;
var Rollback_js_1 = require("./Rollback.js");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var LagCompensation = /** @class */ (function () {
    function LagCompensation() {
        this.rollback = new Rollback_js_1.Rollback();
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    LagCompensation.prototype.enable = function () {
        this.rollback.enable();
        this.logger.info("Lag compensation enabled");
    };
    LagCompensation.prototype.disable = function () {
        this.rollback.disable();
        this.logger.info("Lag compensation disabled");
    };
    LagCompensation.prototype.hitScan = function (origin, direction, latency) {
        var targetTick = this.calculateTargetTick(latency);
        var state = this.rollback.restoreState(targetTick);
        if (!state) {
            this.logger.warn("No state available for lag compensation");
            return false;
        }
        // Perform hit scan on rewound state
        return this.performHitScan(origin, direction, state);
    };
    LagCompensation.prototype.serverRewind = function (latency) {
        var targetTick = this.calculateTargetTick(latency);
        return this.rollback.restoreState(targetTick);
    };
    LagCompensation.prototype.calculateTargetTick = function (latency) {
        return Math.floor(Date.now() - latency);
    };
    LagCompensation.prototype.performHitScan = function (origin, direction, state) {
        // Simplified hit scan implementation
        return false;
    };
    LagCompensation.prototype.saveSnapshot = function (tick, snapshot) {
        this.rollback.saveState(tick, snapshot);
    };
    LagCompensation.prototype.tick = function (deltaTime) {
        // Lag compensation tick
    };
    return LagCompensation;
}());
exports.LagCompensation = LagCompensation;
