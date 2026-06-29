"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkLogger = exports.NetworkValidator = exports.NetworkRegistry = exports.NetworkFactory = exports.NetworkSettings = exports.NetworkStatistics = exports.NetworkDebugger = exports.Heartbeat = exports.Compression = exports.BandwidthManager = exports.Reliability = exports.ChannelType = exports.TickSynchronizer = exports.NetworkTime = exports.AuthorityMode = exports.Ownership = exports.InterestType = exports.VisibilityManager = exports.InterestManager = exports.LagCompensation = exports.Rollback = exports.Prediction = exports.SnapshotInterpolationClass = exports.SnapshotBuffer = exports.FieldType = exports.ReplicationManager = exports.RPCManager = exports.WebSocketTransport = exports.UDPTransport = exports.TCPTransport = exports.Transport = exports.PacketEncryption = exports.PacketCompressor = exports.PacketSerializer = exports.PacketType = exports.PacketBuilder = exports.NetworkContext = exports.NetworkState = exports.NetworkRole = exports.NetworkMode = exports.NetworkSession = exports.Connection = exports.ComponentType = exports.NetworkComponent = exports.NetworkEntity = exports.NetworkWorld = exports.NetworkServer = exports.NetworkClient = exports.NetworkManager = exports.NetworkSDK = void 0;
exports.LogLevel = void 0;
var NetworkManager_js_1 = require("./NetworkManager.js");
Object.defineProperty(exports, "NetworkManager", { enumerable: true, get: function () { return NetworkManager_js_1.NetworkManager; } });
var NetworkClient_js_1 = require("./NetworkClient.js");
Object.defineProperty(exports, "NetworkClient", { enumerable: true, get: function () { return NetworkClient_js_1.NetworkClient; } });
var NetworkServer_js_1 = require("./NetworkServer.js");
Object.defineProperty(exports, "NetworkServer", { enumerable: true, get: function () { return NetworkServer_js_1.NetworkServer; } });
var NetworkWorld_js_1 = require("./NetworkWorld.js");
Object.defineProperty(exports, "NetworkWorld", { enumerable: true, get: function () { return NetworkWorld_js_1.NetworkWorld; } });
var NetworkEntity_js_1 = require("./NetworkEntity.js");
Object.defineProperty(exports, "NetworkEntity", { enumerable: true, get: function () { return NetworkEntity_js_1.NetworkEntity; } });
var NetworkComponent_js_1 = require("./NetworkComponent.js");
Object.defineProperty(exports, "NetworkComponent", { enumerable: true, get: function () { return NetworkComponent_js_1.NetworkComponent; } });
Object.defineProperty(exports, "ComponentType", { enumerable: true, get: function () { return NetworkComponent_js_1.ComponentType; } });
var Connection_js_1 = require("./Connection.js");
Object.defineProperty(exports, "Connection", { enumerable: true, get: function () { return Connection_js_1.Connection; } });
var NetworkSession_js_1 = require("./NetworkSession.js");
Object.defineProperty(exports, "NetworkSession", { enumerable: true, get: function () { return NetworkSession_js_1.NetworkSession; } });
var Packet_js_1 = require("./Packet.js");
Object.defineProperty(exports, "PacketBuilder", { enumerable: true, get: function () { return Packet_js_1.PacketBuilder; } });
Object.defineProperty(exports, "PacketType", { enumerable: true, get: function () { return Packet_js_1.PacketType; } });
var PacketSerializer_js_1 = require("./PacketSerializer.js");
Object.defineProperty(exports, "PacketSerializer", { enumerable: true, get: function () { return PacketSerializer_js_1.PacketSerializer; } });
var PacketCompressor_js_1 = require("./PacketCompressor.js");
Object.defineProperty(exports, "PacketCompressor", { enumerable: true, get: function () { return PacketCompressor_js_1.PacketCompressor; } });
var PacketEncryption_js_1 = require("./PacketEncryption.js");
Object.defineProperty(exports, "PacketEncryption", { enumerable: true, get: function () { return PacketEncryption_js_1.PacketEncryption; } });
var Transport_js_1 = require("./Transport.js");
Object.defineProperty(exports, "Transport", { enumerable: true, get: function () { return Transport_js_1.Transport; } });
var TCPTransport_js_1 = require("./TCPTransport.js");
Object.defineProperty(exports, "TCPTransport", { enumerable: true, get: function () { return TCPTransport_js_1.TCPTransport; } });
var UDPTransport_js_1 = require("./UDPTransport.js");
Object.defineProperty(exports, "UDPTransport", { enumerable: true, get: function () { return UDPTransport_js_1.UDPTransport; } });
var WebSocketTransport_js_1 = require("./WebSocketTransport.js");
Object.defineProperty(exports, "WebSocketTransport", { enumerable: true, get: function () { return WebSocketTransport_js_1.WebSocketTransport; } });
var RPCManager_js_1 = require("./RPCManager.js");
Object.defineProperty(exports, "RPCManager", { enumerable: true, get: function () { return RPCManager_js_1.RPCManager; } });
var ReplicationManager_js_1 = require("./ReplicationManager.js");
Object.defineProperty(exports, "ReplicationManager", { enumerable: true, get: function () { return ReplicationManager_js_1.ReplicationManager; } });
var Replication_js_1 = require("./Replication.js");
Object.defineProperty(exports, "FieldType", { enumerable: true, get: function () { return Replication_js_1.FieldType; } });
var SnapshotBuffer_js_1 = require("./SnapshotBuffer.js");
Object.defineProperty(exports, "SnapshotBuffer", { enumerable: true, get: function () { return SnapshotBuffer_js_1.SnapshotBuffer; } });
var SnapshotInterpolation_js_1 = require("./SnapshotInterpolation.js");
Object.defineProperty(exports, "SnapshotInterpolationClass", { enumerable: true, get: function () { return SnapshotInterpolation_js_1.SnapshotInterpolation; } });
var Prediction_js_1 = require("./Prediction.js");
Object.defineProperty(exports, "Prediction", { enumerable: true, get: function () { return Prediction_js_1.Prediction; } });
var Rollback_js_1 = require("./Rollback.js");
Object.defineProperty(exports, "Rollback", { enumerable: true, get: function () { return Rollback_js_1.Rollback; } });
var LagCompensation_js_1 = require("./LagCompensation.js");
Object.defineProperty(exports, "LagCompensation", { enumerable: true, get: function () { return LagCompensation_js_1.LagCompensation; } });
var InterestManager_js_1 = require("./InterestManager.js");
Object.defineProperty(exports, "InterestManager", { enumerable: true, get: function () { return InterestManager_js_1.InterestManager; } });
Object.defineProperty(exports, "InterestType", { enumerable: true, get: function () { return InterestManager_js_1.InterestType; } });
var VisibilityManager_js_1 = require("./VisibilityManager.js");
Object.defineProperty(exports, "VisibilityManager", { enumerable: true, get: function () { return VisibilityManager_js_1.VisibilityManager; } });
var Ownership_js_1 = require("./Ownership.js");
Object.defineProperty(exports, "Ownership", { enumerable: true, get: function () { return Ownership_js_1.Ownership; } });
var Authority_js_1 = require("./Authority.js");
Object.defineProperty(exports, "AuthorityMode", { enumerable: true, get: function () { return Authority_js_1.AuthorityMode; } });
var NetworkTime_js_1 = require("./NetworkTime.js");
Object.defineProperty(exports, "NetworkTime", { enumerable: true, get: function () { return NetworkTime_js_1.NetworkTime; } });
var TickSynchronizer_js_1 = require("./TickSynchronizer.js");
Object.defineProperty(exports, "TickSynchronizer", { enumerable: true, get: function () { return TickSynchronizer_js_1.TickSynchronizer; } });
var Channel_js_1 = require("./Channel.js");
Object.defineProperty(exports, "ChannelType", { enumerable: true, get: function () { return Channel_js_1.ChannelType; } });
var Reliability_js_1 = require("./Reliability.js");
Object.defineProperty(exports, "Reliability", { enumerable: true, get: function () { return Reliability_js_1.Reliability; } });
var BandwidthManager_js_1 = require("./BandwidthManager.js");
Object.defineProperty(exports, "BandwidthManager", { enumerable: true, get: function () { return BandwidthManager_js_1.BandwidthManager; } });
var Compression_js_1 = require("./Compression.js");
Object.defineProperty(exports, "Compression", { enumerable: true, get: function () { return Compression_js_1.Compression; } });
var Heartbeat_js_1 = require("./Heartbeat.js");
Object.defineProperty(exports, "Heartbeat", { enumerable: true, get: function () { return Heartbeat_js_1.Heartbeat; } });
var NetworkDebugger_js_1 = require("./NetworkDebugger.js");
Object.defineProperty(exports, "NetworkDebugger", { enumerable: true, get: function () { return NetworkDebugger_js_1.NetworkDebugger; } });
var NetworkStatistics_js_1 = require("./NetworkStatistics.js");
Object.defineProperty(exports, "NetworkStatistics", { enumerable: true, get: function () { return NetworkStatistics_js_1.NetworkStatistics; } });
var NetworkSettings_js_1 = require("./NetworkSettings.js");
Object.defineProperty(exports, "NetworkSettings", { enumerable: true, get: function () { return NetworkSettings_js_1.NetworkSettings; } });
var NetworkFactory_js_1 = require("./NetworkFactory.js");
Object.defineProperty(exports, "NetworkFactory", { enumerable: true, get: function () { return NetworkFactory_js_1.NetworkFactory; } });
var NetworkRegistry_js_1 = require("./NetworkRegistry.js");
Object.defineProperty(exports, "NetworkRegistry", { enumerable: true, get: function () { return NetworkRegistry_js_1.NetworkRegistry; } });
var NetworkValidator_js_1 = require("./NetworkValidator.js");
Object.defineProperty(exports, "NetworkValidator", { enumerable: true, get: function () { return NetworkValidator_js_1.NetworkValidator; } });
var NetworkLogger_js_1 = require("./NetworkLogger.js");
Object.defineProperty(exports, "NetworkLogger", { enumerable: true, get: function () { return NetworkLogger_js_1.NetworkLogger; } });
Object.defineProperty(exports, "LogLevel", { enumerable: true, get: function () { return NetworkLogger_js_1.LogLevel; } });
var Network_js_1 = require("./Network.js");
Object.defineProperty(exports, "NetworkMode", { enumerable: true, get: function () { return Network_js_1.NetworkMode; } });
Object.defineProperty(exports, "NetworkRole", { enumerable: true, get: function () { return Network_js_1.NetworkRole; } });
Object.defineProperty(exports, "NetworkState", { enumerable: true, get: function () { return Network_js_1.NetworkState; } });
var NetworkContext_js_1 = require("./NetworkContext.js");
Object.defineProperty(exports, "NetworkContext", { enumerable: true, get: function () { return NetworkContext_js_1.NetworkContext; } });
var NetworkSDK = /** @class */ (function () {
    function NetworkSDK() {
        this.manager = NetworkManager_js_1.NetworkManager.getInstance();
        this.statistics = new NetworkStatistics_js_1.NetworkStatistics();
        this.settings = new NetworkSettings_js_1.NetworkSettings();
        this.validator = new NetworkValidator_js_1.NetworkValidator();
        this.logger = new NetworkLogger_js_1.NetworkLogger();
        this.initialized = false;
    }
    NetworkSDK.getInstance = function () {
        if (!NetworkSDK.instance) {
            NetworkSDK.instance = new NetworkSDK();
        }
        return NetworkSDK.instance;
    };
    NetworkSDK.prototype.initialize = function () {
        if (this.initialized) {
            return;
        }
        this.initialized = true;
    };
    NetworkSDK.prototype.shutdown = function () {
        if (!this.initialized) {
            return;
        }
        this.initialized = false;
    };
    NetworkSDK.prototype.connect = function (host, port) {
        this.manager.connect(host, port);
    };
    NetworkSDK.prototype.disconnect = function () {
        this.manager.disconnect();
    };
    NetworkSDK.prototype.getManager = function () {
        return this.manager;
    };
    NetworkSDK.prototype.getStatistics = function () {
        return this.statistics;
    };
    NetworkSDK.prototype.getSettings = function () {
        return this.settings;
    };
    NetworkSDK.prototype.getValidator = function () {
        return this.validator;
    };
    NetworkSDK.prototype.getLogger = function () {
        return this.logger;
    };
    NetworkSDK.prototype.isInitialized = function () {
        return this.initialized;
    };
    return NetworkSDK;
}());
exports.NetworkSDK = NetworkSDK;
