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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reliability = void 0;
var events_1 = require("events");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var Reliability = /** @class */ (function (_super) {
    __extends(Reliability, _super);
    function Reliability() {
        var _this = _super.call(this) || this;
        _this.sequence = 0;
        _this.ackedSequences = new Set();
        _this.nakSequences = new Set();
        _this.rtt = 0;
        _this.logger = new NetworkLogger_js_1.NetworkLogger();
        return _this;
    }
    Reliability.prototype.send = function (sequence) {
        this.sequence = sequence;
        this.logger.debug("Sent packet with sequence ".concat(sequence));
    };
    Reliability.prototype.ack = function (sequence) {
        this.ackedSequences.add(sequence);
        this.emit("acked", sequence);
        this.logger.debug("Acked packet ".concat(sequence));
    };
    Reliability.prototype.nak = function (sequence) {
        this.nakSequences.add(sequence);
        this.emit("naked", sequence);
        this.logger.debug("Naked packet ".concat(sequence));
    };
    Reliability.prototype.retransmit = function (sequence) {
        this.emit("retransmit", sequence);
        this.logger.debug("Retransmitting packet ".concat(sequence));
    };
    Reliability.prototype.updateRTT = function (rtt) {
        this.rtt = rtt;
        this.logger.debug("RTT updated to ".concat(rtt, "ms"));
    };
    Reliability.prototype.getRTT = function () {
        return this.rtt;
    };
    Reliability.prototype.isAcked = function (sequence) {
        return this.ackedSequences.has(sequence);
    };
    Reliability.prototype.isNaked = function (sequence) {
        return this.nakSequences.has(sequence);
    };
    Reliability.prototype.cleanup = function () {
        this.ackedSequences.clear();
        this.nakSequences.clear();
    };
    return Reliability;
}(events_1.EventEmitter));
exports.Reliability = Reliability;
