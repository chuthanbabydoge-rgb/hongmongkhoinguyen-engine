"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkTime = void 0;
var NetworkTime = /** @class */ (function () {
    function NetworkTime() {
    }
    NetworkTime.setServerTime = function (time) {
        NetworkTime.serverTime = time;
        NetworkTime.calculateOffset();
    };
    NetworkTime.setClientTime = function (time) {
        NetworkTime.clientTime = time;
        NetworkTime.calculateOffset();
    };
    NetworkTime.setTimeScale = function (scale) {
        NetworkTime.timeScale = scale;
    };
    NetworkTime.getServerTime = function () {
        return NetworkTime.serverTime;
    };
    NetworkTime.getClientTime = function () {
        return NetworkTime.clientTime;
    };
    NetworkTime.getTimeOffset = function () {
        return NetworkTime.timeOffset;
    };
    NetworkTime.getTimeScale = function () {
        return NetworkTime.timeScale;
    };
    NetworkTime.getNetworkTime = function () {
        return NetworkTime.clientTime + NetworkTime.timeOffset;
    };
    NetworkTime.calculateOffset = function () {
        NetworkTime.timeOffset = NetworkTime.serverTime - NetworkTime.clientTime;
    };
    NetworkTime.tick = function (deltaTime) {
        NetworkTime.clientTime += deltaTime * NetworkTime.timeScale;
        NetworkTime.serverTime += deltaTime;
    };
    NetworkTime.serverTime = 0;
    NetworkTime.clientTime = 0;
    NetworkTime.timeOffset = 0;
    NetworkTime.timeScale = 1.0;
    return NetworkTime;
}());
exports.NetworkTime = NetworkTime;
