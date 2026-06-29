"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkSession = void 0;
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var NetworkSession = /** @class */ (function () {
    function NetworkSession(id, connection) {
        this.authenticated = false;
        this.id = id;
        this.connection = connection;
        this.logger = new NetworkLogger_js_1.NetworkLogger();
        this.createdAt = Date.now();
        this.lastActive = Date.now();
    }
    NetworkSession.prototype.authenticate = function () {
        this.authenticated = true;
        this.logger.info("Session authenticated: ".concat(this.id));
    };
    NetworkSession.prototype.isAuthenticated = function () {
        return this.authenticated;
    };
    NetworkSession.prototype.getConnection = function () {
        return this.connection;
    };
    NetworkSession.prototype.updateActivity = function () {
        this.lastActive = Date.now();
    };
    NetworkSession.prototype.getLastActive = function () {
        return this.lastActive;
    };
    NetworkSession.prototype.getAge = function () {
        return Date.now() - this.createdAt;
    };
    NetworkSession.prototype.send = function (data, reliable) {
        if (reliable === void 0) { reliable = false; }
        this.connection.send(data, reliable);
    };
    NetworkSession.prototype.destroy = function () {
        this.authenticated = false;
        this.logger.info("Session destroyed: ".concat(this.id));
    };
    return NetworkSession;
}());
exports.NetworkSession = NetworkSession;
