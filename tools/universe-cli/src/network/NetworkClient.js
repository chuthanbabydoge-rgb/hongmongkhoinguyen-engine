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
exports.NetworkClient = void 0;
var events_1 = require("events");
var Connection_js_1 = require("./Connection.js");
var UDPTransport_js_1 = require("./UDPTransport.js");
var Prediction_js_1 = require("./Prediction.js");
var SnapshotInterpolation_js_1 = require("./SnapshotInterpolation.js");
var RPCManager_js_1 = require("./RPCManager.js");
var ReplicationManager_js_1 = require("./ReplicationManager.js");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var NetworkStatistics_js_1 = require("./NetworkStatistics.js");
var Heartbeat_js_1 = require("./Heartbeat.js");
var NetworkClient = /** @class */ (function (_super) {
    __extends(NetworkClient, _super);
    function NetworkClient(host, port, settings) {
        var _this = _super.call(this) || this;
        _this.connection = null;
        _this.connected = false;
        _this.host = host;
        _this.port = port;
        _this.settings = settings;
        _this.transport = new UDPTransport_js_1.UDPTransport();
        _this.prediction = new Prediction_js_1.Prediction();
        _this.interpolation = new SnapshotInterpolation_js_1.SnapshotInterpolation();
        _this.rpcManager = new RPCManager_js_1.RPCManager();
        _this.replicationManager = new ReplicationManager_js_1.ReplicationManager();
        _this.logger = new NetworkLogger_js_1.NetworkLogger();
        _this.statistics = new NetworkStatistics_js_1.NetworkStatistics();
        _this.heartbeat = new Heartbeat_js_1.Heartbeat();
        return _this;
    }
    NetworkClient.prototype.connect = function () {
        return __awaiter(this, void 0, void 0, function () {
            var error_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.connected) {
                            throw new Error("Already connected");
                        }
                        this.logger.info("Connecting to ".concat(this.host, ":").concat(this.port));
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        this.connection = new Connection_js_1.Connection(this.host, this.port, this.transport);
                        this.connection.on("connected", function () { return _this.onConnected(); });
                        this.connection.on("disconnected", function () { return _this.onDisconnected(); });
                        this.connection.on("data", function (data) { return _this.onData(data); });
                        this.connection.on("error", function (error) { return _this.onError(error); });
                        return [4 /*yield*/, this.connection.connect()];
                    case 2:
                        _a.sent();
                        if (this.settings.isPredictionEnabled()) {
                            this.prediction.enable();
                        }
                        if (this.settings.isInterpolationEnabled()) {
                            this.interpolation.enable();
                        }
                        this.heartbeat.start();
                        this.connected = true;
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _a.sent();
                        this.logger.error("Connection failed", error_1);
                        this.emit("error", error_1);
                        throw error_1;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    NetworkClient.prototype.disconnect = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this.connected) {
                            return [2 /*return*/];
                        }
                        this.logger.info("Disconnecting");
                        this.heartbeat.stop();
                        if (!this.connection) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.connection.disconnect()];
                    case 1:
                        _a.sent();
                        this.connection = null;
                        _a.label = 2;
                    case 2:
                        this.prediction.disable();
                        this.interpolation.disable();
                        this.connected = false;
                        this.emit("disconnected");
                        return [2 /*return*/];
                }
            });
        });
    };
    NetworkClient.prototype.reconnect = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.disconnect()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.connect()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    NetworkClient.prototype.send = function (data, reliable) {
        if (reliable === void 0) { reliable = false; }
        if (!this.connection) {
            this.logger.warn("Cannot send: not connected");
            return;
        }
        this.connection.send(data, reliable);
        this.statistics.trackSent(data);
    };
    NetworkClient.prototype.callRPC = function (name) {
        var _a;
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        (_a = this.rpcManager).callClient.apply(_a, __spreadArray([name], args, false));
    };
    NetworkClient.prototype.onConnected = function () {
        this.logger.info("Connected to server");
        this.emit("connected");
    };
    NetworkClient.prototype.onDisconnected = function () {
        this.logger.info("Disconnected from server");
        this.connected = false;
        this.emit("disconnected");
    };
    NetworkClient.prototype.onData = function (data) {
        this.statistics.trackReceived(data);
        this.emit("data", data);
    };
    NetworkClient.prototype.onError = function (error) {
        this.logger.error("Connection error", error);
        this.emit("error", error);
    };
    NetworkClient.prototype.tick = function (deltaTime) {
        if (!this.connected) {
            return;
        }
        this.prediction.tick(deltaTime);
        this.interpolation.tick(deltaTime);
        this.heartbeat.tick(deltaTime);
        if (this.connection) {
            this.connection.tick(deltaTime);
        }
    };
    NetworkClient.prototype.getLatency = function () {
        return this.connection ? this.connection.getLatency() : 0;
    };
    NetworkClient.prototype.isConnected = function () {
        return this.connected;
    };
    NetworkClient.prototype.getStatistics = function () {
        return this.statistics;
    };
    return NetworkClient;
}(events_1.EventEmitter));
exports.NetworkClient = NetworkClient;
