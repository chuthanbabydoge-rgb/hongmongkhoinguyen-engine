"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TickSynchronizer = void 0;
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var TickSynchronizer = /** @class */ (function () {
    function TickSynchronizer(tickRate) {
        if (tickRate === void 0) { tickRate = 30; }
        this.serverTick = 0;
        this.clientTick = 0;
        this.tickRate = 30;
        this.tickAccumulator = 0;
        this.tickRate = tickRate;
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    TickSynchronizer.prototype.setTickRate = function (rate) {
        this.tickRate = rate;
        this.logger.info("Tick rate set to ".concat(rate));
    };
    TickSynchronizer.prototype.getTickRate = function () {
        return this.tickRate;
    };
    TickSynchronizer.prototype.getServerTick = function () {
        return this.serverTick;
    };
    TickSynchronizer.prototype.getClientTick = function () {
        return this.clientTick;
    };
    TickSynchronizer.prototype.incrementServerTick = function () {
        this.serverTick++;
    };
    TickSynchronizer.prototype.incrementClientTick = function () {
        this.clientTick++;
    };
    TickSynchronizer.prototype.syncServerTick = function (tick) {
        this.serverTick = tick;
        this.logger.debug("Synced server tick to ".concat(tick));
    };
    TickSynchronizer.prototype.syncClientTick = function (tick) {
        this.clientTick = tick;
        this.logger.debug("Synced client tick to ".concat(tick));
    };
    TickSynchronizer.prototype.tick = function (deltaTime) {
        this.tickAccumulator += deltaTime;
        var tickInterval = 1 / this.tickRate;
        var ticks = 0;
        while (this.tickAccumulator >= tickInterval) {
            this.tickAccumulator -= tickInterval;
            this.incrementClientTick();
            ticks++;
        }
        return ticks;
    };
    return TickSynchronizer;
}());
exports.TickSynchronizer = TickSynchronizer;
