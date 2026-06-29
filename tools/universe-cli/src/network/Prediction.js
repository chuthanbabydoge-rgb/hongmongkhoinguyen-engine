"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Prediction = void 0;
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var Prediction = /** @class */ (function () {
    function Prediction() {
        this.inputBuffer = [];
        this.enabled = false;
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    Prediction.prototype.enable = function () {
        this.enabled = true;
        this.logger.info("Client prediction enabled");
    };
    Prediction.prototype.disable = function () {
        this.enabled = false;
        this.logger.info("Client prediction disabled");
    };
    Prediction.prototype.isEnabled = function () {
        return this.enabled;
    };
    Prediction.prototype.addInput = function (input, tick) {
        if (!this.enabled) {
            return;
        }
        var state = {
            tick: tick,
            input: input,
            timestamp: Date.now()
        };
        this.inputBuffer.push(state);
        this.logger.debug("Added input for tick ".concat(tick));
    };
    Prediction.prototype.getInput = function (tick) {
        return this.inputBuffer.find(function (s) { return s.tick === tick; });
    };
    Prediction.prototype.removeInputsBefore = function (tick) {
        this.inputBuffer = this.inputBuffer.filter(function (s) { return s.tick >= tick; });
    };
    Prediction.prototype.clear = function () {
        this.inputBuffer = [];
        this.logger.debug("Cleared input buffer");
    };
    Prediction.prototype.tick = function (deltaTime) {
        if (!this.enabled) {
            return;
        }
        // Process inputs
    };
    return Prediction;
}());
exports.Prediction = Prediction;
