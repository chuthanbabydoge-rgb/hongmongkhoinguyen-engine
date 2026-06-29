"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rollback = void 0;
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var Rollback = /** @class */ (function () {
    function Rollback() {
        this.stateHistory = new Map();
        this.rollbackWindow = 1000;
        this.enabled = false;
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    Rollback.prototype.enable = function () {
        this.enabled = true;
        this.logger.info("Rollback enabled");
    };
    Rollback.prototype.disable = function () {
        this.enabled = false;
        this.logger.info("Rollback disabled");
    };
    Rollback.prototype.isEnabled = function () {
        return this.enabled;
    };
    Rollback.prototype.saveState = function (tick, state) {
        if (!this.enabled) {
            return;
        }
        this.stateHistory.set(tick, state);
        this.cleanupOldStates();
        this.logger.debug("Saved state for tick ".concat(tick));
    };
    Rollback.prototype.restoreState = function (tick) {
        if (!this.enabled) {
            return null;
        }
        var state = this.stateHistory.get(tick);
        if (state) {
            this.logger.debug("Restored state for tick ".concat(tick));
            return state;
        }
        this.logger.warn("State not found for tick ".concat(tick));
        return null;
    };
    Rollback.prototype.replayInputs = function (tick, inputs) {
        if (!this.enabled) {
            return;
        }
        this.logger.debug("Replaying inputs for tick ".concat(tick));
    };
    Rollback.prototype.cleanupOldStates = function () {
        var now = Date.now();
        var cutoff = now - this.rollbackWindow;
        for (var _i = 0, _a = this.stateHistory.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], tick = _b[0], state = _b[1];
            if (state.timestamp < cutoff) {
                this.stateHistory.delete(tick);
            }
        }
    };
    Rollback.prototype.clear = function () {
        this.stateHistory.clear();
        this.logger.debug("Cleared rollback state history");
    };
    return Rollback;
}());
exports.Rollback = Rollback;
