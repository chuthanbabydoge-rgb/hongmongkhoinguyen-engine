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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkServer = void 0;
var events_1 = require("events");
var ConnectionManager_js_1 = require("./ConnectionManager.js");
var UDPTransport_js_1 = require("./UDPTransport.js");
var ReplicationManager_js_1 = require("./ReplicationManager.js");
var RPCManager_js_1 = require("./RPCManager.js");
var InterestManager_js_1 = require("./InterestManager.js");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var NetworkStatistics_js_1 = require("./NetworkStatistics.js");
var NetworkSession_js_1 = require("./NetworkSession.js");
var NetworkServer = /** @class */ (function (_super) {
    __extends(NetworkServer, _super);
    function NetworkServer(port, settings) {
        var _this = _super.call(this) || this;
        _this.sessions = new Map();
        _this.running = false;
        _this.currentTick = 0;
        _this.port = port;
        _this.settings = settings;
        _this.transport = new UDPTransport_js_1.UDPTransport();
        _this.connectionManager = new ConnectionManager_js_1.ConnectionManager(_this.transport, settings);
        _this.replicationManager = new ReplicationManager_js_1.ReplicationManager();
        _this.rpcManager = new RPCManager_js_1.RPCManager();
        _this.interestManager = new InterestManager_js_1.InterestManager();
        _this.logger = new NetworkLogger_js_1.NetworkLogger();
        _this.statistics = new NetworkStatistics_js_1.NetworkStatistics();
        _this.connectionManager.on("connected", function (connection) { return _this.onConnected(connection); });
        _this.connectionManager.on("disconnected", function (connection) { return _this.onDisconnected(connection); });
        _this.connectionManager.on("data", function (connection, data) { return _this.onData(connection, data); });
        return _this;
    }
    NetworkServer.prototype.start = function () {
        return __awaiter(this, void 0, void 0, function () {
            var error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.running) {
                            throw new Error("Server already running");
                        }
                        this.logger.info("Starting server on port ".concat(this.port));
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.connectionManager.start(this.port)];
                    case 2:
                        _a.sent();
                        this.running = true;
                        this.emit("started", { port: this.port });
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _a.sent();
                        this.logger.error("Failed to start server", error_1);
                        throw error_1;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    NetworkServer.prototype.stop = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, session;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!this.running) {
                            return [2 /*return*/];
                        }
                        this.logger.info("Stopping server");
                        return [4 /*yield*/, this.connectionManager.stop()];
                    case 1:
                        _b.sent();
                        for (_i = 0, _a = this.sessions.values(); _i < _a.length; _i++) {
                            session = _a[_i];
                            session.destroy();
                        }
                        this.sessions.clear();
                        this.running = false;
                        this.emit("stopped");
                        return [2 /*return*/];
                }
            });
        });
    };
    NetworkServer.prototype.broadcast = function (data, reliable) {
        if (reliable === void 0) { reliable = false; }
        this.connectionManager.broadcast(data, reliable);
        this.statistics.trackBroadcast(data);
    };
    NetworkServer.prototype.sendTo = function (connectionId, data, reliable) {
        if (reliable === void 0) { reliable = false; }
        this.connectionManager.sendTo(connectionId, data, reliable);
    };
    NetworkServer.prototype.callRPC = function (name) {
        var _a;
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        (_a = this.rpcManager).callServer.apply(_a, __spreadArray([name], args, false));
    };
    NetworkServer.prototype.broadcastRPC = function (name) {
        var _a;
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        (_a = this.rpcManager).broadcast.apply(_a, __spreadArray([name], args, false));
    };
    NetworkServer.prototype.onConnected = function (connection) {
        this.logger.info("Client connected: ".concat(connection.id));
        var session = new NetworkSession_js_1.NetworkSession(connection.id, connection);
        this.sessions.set(connection.id, session);
        this.emit("clientConnected", session);
    };
    NetworkServer.prototype.onDisconnected = function (connection) {
        this.logger.info("Client disconnected: ".concat(connection.id));
        var session = this.sessions.get(connection.id);
        if (session) {
            session.destroy();
            this.sessions.delete(connection.id);
        }
        this.emit("clientDisconnected", connection.id);
    };
    NetworkServer.prototype.onData = function (connection, data) {
        this.statistics.trackReceived(data);
        this.emit("data", connection.id, data);
    };
    NetworkServer.prototype.tick = function (deltaTime) {
        if (!this.running) {
            return;
        }
        this.currentTick++;
        this.connectionManager.tick(deltaTime);
        this.replicationManager.tick(deltaTime);
        this.interestManager.tick(deltaTime);
    };
    NetworkServer.prototype.getTick = function () {
        return this.currentTick;
    };
    NetworkServer.prototype.getConnectionCount = function () {
        return this.connectionManager.getConnectionCount();
    };
    NetworkServer.prototype.getSession = function (connectionId) {
        return this.sessions.get(connectionId);
    };
    NetworkServer.prototype.getStatistics = function () {
        return this.statistics;
    };
    NetworkServer.prototype.isRunning = function () {
        return this.running;
    };
    return NetworkServer;
}(events_1.EventEmitter));
exports.NetworkServer = NetworkServer;
