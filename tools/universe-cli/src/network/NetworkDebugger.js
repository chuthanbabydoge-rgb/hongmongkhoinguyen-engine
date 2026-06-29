"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkDebugger = void 0;
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var NetworkDebugger = /** @class */ (function () {
    function NetworkDebugger() {
        this.enabled = false;
        this.modes = new Set();
        this.logger = new NetworkLogger_js_1.NetworkLogger();
        this.modes.add("packet");
        this.modes.add("rpc");
        this.modes.add("replication");
    }
    NetworkDebugger.prototype.enable = function () {
        this.enabled = true;
        this.logger.info("Network debugger enabled");
    };
    NetworkDebugger.prototype.disable = function () {
        this.enabled = false;
        this.logger.info("Network debugger disabled");
    };
    NetworkDebugger.prototype.isEnabled = function () {
        return this.enabled;
    };
    NetworkDebugger.prototype.enableMode = function (mode) {
        this.modes.add(mode);
        this.logger.info("Enabled debug mode: ".concat(mode));
    };
    NetworkDebugger.prototype.disableMode = function (mode) {
        this.modes.delete(mode);
        this.logger.info("Disabled debug mode: ".concat(mode));
    };
    NetworkDebugger.prototype.getModes = function () {
        return Array.from(this.modes);
    };
    NetworkDebugger.prototype.logPacket = function (packet) {
        if (!this.enabled || !this.modes.has("packet")) {
            return;
        }
        this.logger.debug("Packet:", packet);
    };
    NetworkDebugger.prototype.logRPC = function (name, args) {
        if (!this.enabled || !this.modes.has("rpc")) {
            return;
        }
        this.logger.debug("RPC: ".concat(name), args);
    };
    NetworkDebugger.prototype.logReplication = function (entityId, data) {
        if (!this.enabled || !this.modes.has("replication")) {
            return;
        }
        this.logger.debug("Replication: ".concat(entityId), data);
    };
    NetworkDebugger.prototype.logPrediction = function (tick, input) {
        if (!this.enabled || !this.modes.has("prediction")) {
            return;
        }
        this.logger.debug("Prediction: ".concat(tick), input);
    };
    NetworkDebugger.prototype.logRollback = function (tick) {
        if (!this.enabled || !this.modes.has("rollback")) {
            return;
        }
        this.logger.debug("Rollback: ".concat(tick));
    };
    return NetworkDebugger;
}());
exports.NetworkDebugger = NetworkDebugger;
