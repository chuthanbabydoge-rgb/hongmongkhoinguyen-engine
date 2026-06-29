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
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkManager = void 0;
var events_1 = require("events");
var Network_js_1 = require("./Network.js");
var NetworkClient_js_1 = require("./NetworkClient.js");
var NetworkServer_js_1 = require("./NetworkServer.js");
var NetworkWorld_js_1 = require("./NetworkWorld.js");
var NetworkSettings_js_1 = require("./NetworkSettings.js");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var NetworkStatistics_js_1 = require("./NetworkStatistics.js");
var NetworkManager = /** @class */ (function (_super) {
    __extends(NetworkManager, _super);
    function NetworkManager() {
        var _this = _super.call(this) || this;
        _this.client = null;
        _this.server = null;
        _this.worlds = new Map();
        _this.initialized = false;
        _this.state = Network_js_1.NetworkState.Disconnected;
        _this.settings = new NetworkSettings_js_1.NetworkSettings();
        _this.logger = new NetworkLogger_js_1.NetworkLogger();
        _this.statistics = new NetworkStatistics_js_1.NetworkStatistics();
        return _this;
    }
    NetworkManager.getInstance = function () {
        if (!NetworkManager.instance) {
            NetworkManager.instance = new NetworkManager();
        }
        return NetworkManager.instance;
    };
    NetworkManager.prototype.initialize = function (config) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.initialized) {
                            this.logger.warn("NetworkManager already initialized");
                            return [2 /*return*/];
                        }
                        this.logger.info("Initializing NetworkManager", config);
                        this.settings.applyConfig(config);
                        if (!(config.mode === Network_js_1.NetworkMode.SinglePlayer)) return [3 /*break*/, 1];
                        this.state = Network_js_1.NetworkState.Connected;
                        this.emit("connected");
                        return [3 /*break*/, 11];
                    case 1:
                        if (!(config.mode === Network_js_1.NetworkMode.Multiplayer || config.mode === Network_js_1.NetworkMode.ListenServer)) return [3 /*break*/, 9];
                        if (!(config.role === Network_js_1.NetworkRole.Host)) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.startServer(config.port || 7777)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.connect("localhost", config.port || 7777)];
                    case 3:
                        _a.sent();
                        return [3 /*break*/, 8];
                    case 4:
                        if (!(config.role === Network_js_1.NetworkRole.Client)) return [3 /*break*/, 6];
                        return [4 /*yield*/, this.connect(config.host || "localhost", config.port || 7777)];
                    case 5:
                        _a.sent();
                        return [3 /*break*/, 8];
                    case 6:
                        if (!(config.role === Network_js_1.NetworkRole.Server)) return [3 /*break*/, 8];
                        return [4 /*yield*/, this.startServer(config.port || 7777)];
                    case 7:
                        _a.sent();
                        _a.label = 8;
                    case 8: return [3 /*break*/, 11];
                    case 9:
                        if (!(config.mode === Network_js_1.NetworkMode.DedicatedServer || config.mode === Network_js_1.NetworkMode.MMOServer)) return [3 /*break*/, 11];
                        return [4 /*yield*/, this.startServer(config.port || 7777)];
                    case 10:
                        _a.sent();
                        _a.label = 11;
                    case 11:
                        this.initialized = true;
                        this.logger.info("NetworkManager initialized");
                        return [2 /*return*/];
                }
            });
        });
    };
    NetworkManager.prototype.shutdown = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this.initialized) {
                            return [2 /*return*/];
                        }
                        this.logger.info("Shutting down NetworkManager");
                        if (!this.client) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.client.disconnect()];
                    case 1:
                        _a.sent();
                        this.client = null;
                        _a.label = 2;
                    case 2:
                        if (!this.server) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.server.stop()];
                    case 3:
                        _a.sent();
                        this.server = null;
                        _a.label = 4;
                    case 4:
                        this.worlds.clear();
                        this.initialized = false;
                        this.state = Network_js_1.NetworkState.Disconnected;
                        this.emit("disconnected");
                        this.logger.info("NetworkManager shutdown complete");
                        return [2 /*return*/];
                }
            });
        });
    };
    NetworkManager.prototype.startServer = function (port) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.server) {
                            throw new Error("Server already running");
                        }
                        this.logger.info("Starting server on port ".concat(port));
                        this.server = new NetworkServer_js_1.NetworkServer(port, this.settings);
                        return [4 /*yield*/, this.server.start()];
                    case 1:
                        _a.sent();
                        this.state = Network_js_1.NetworkState.Connected;
                        this.emit("serverStarted", { port: port });
                        return [2 /*return*/];
                }
            });
        });
    };
    NetworkManager.prototype.stopServer = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this.server) {
                            return [2 /*return*/];
                        }
                        this.logger.info("Stopping server");
                        return [4 /*yield*/, this.server.stop()];
                    case 1:
                        _a.sent();
                        this.server = null;
                        this.state = Network_js_1.NetworkState.Disconnected;
                        this.emit("serverStopped");
                        return [2 /*return*/];
                }
            });
        });
    };
    NetworkManager.prototype.connect = function (host, port) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.client) {
                            throw new Error("Already connected");
                        }
                        this.logger.info("Connecting to ".concat(host, ":").concat(port));
                        this.state = Network_js_1.NetworkState.Connecting;
                        this.client = new NetworkClient_js_1.NetworkClient(host, port, this.settings);
                        this.client.on("connected", function () {
                            _this.state = Network_js_1.NetworkState.Connected;
                            _this.emit("connected");
                        });
                        this.client.on("disconnected", function () {
                            _this.state = Network_js_1.NetworkState.Disconnected;
                            _this.client = null;
                            _this.emit("disconnected");
                        });
                        this.client.on("error", function (error) {
                            _this.state = Network_js_1.NetworkState.Error;
                            _this.emit("error", error);
                        });
                        return [4 /*yield*/, this.client.connect()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    NetworkManager.prototype.disconnect = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this.client) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.client.disconnect()];
                    case 1:
                        _a.sent();
                        this.client = null;
                        _a.label = 2;
                    case 2:
                        this.state = Network_js_1.NetworkState.Disconnected;
                        this.emit("disconnected");
                        return [2 /*return*/];
                }
            });
        });
    };
    NetworkManager.prototype.createWorld = function (id) {
        var world = new NetworkWorld_js_1.NetworkWorld(id, this.settings);
        this.worlds.set(id, world);
        this.logger.info("Created network world: ".concat(id));
        return world;
    };
    NetworkManager.prototype.getWorld = function (id) {
        return this.worlds.get(id);
    };
    NetworkManager.prototype.destroyWorld = function (id) {
        var world = this.worlds.get(id);
        if (world) {
            world.destroy();
            this.worlds.delete(id);
            this.logger.info("Destroyed network world: ".concat(id));
        }
    };
    NetworkManager.prototype.getClient = function () {
        return this.client;
    };
    NetworkManager.prototype.getServer = function () {
        return this.server;
    };
    NetworkManager.prototype.getState = function () {
        return this.state;
    };
    NetworkManager.prototype.getStatistics = function () {
        return this.statistics;
    };
    NetworkManager.prototype.isInitialized = function () {
        return this.initialized;
    };
    return NetworkManager;
}(events_1.EventEmitter));
exports.NetworkManager = NetworkManager;
