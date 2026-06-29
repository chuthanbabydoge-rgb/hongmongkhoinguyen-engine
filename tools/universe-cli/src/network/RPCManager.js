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
exports.RPCManager = void 0;
var events_1 = require("events");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var RPCManager = /** @class */ (function (_super) {
    __extends(RPCManager, _super);
    function RPCManager() {
        var _this = _super.call(this) || this;
        _this.clientRPCs = new Map();
        _this.serverRPCs = new Map();
        _this.logger = new NetworkLogger_js_1.NetworkLogger();
        return _this;
    }
    RPCManager.prototype.registerClientRPC = function (definition) {
        this.clientRPCs.set(definition.name, definition);
        this.logger.debug("Registered client RPC: ".concat(definition.name));
    };
    RPCManager.prototype.registerServerRPC = function (definition) {
        this.serverRPCs.set(definition.name, definition);
        this.logger.debug("Registered server RPC: ".concat(definition.name));
    };
    RPCManager.prototype.unregisterClientRPC = function (name) {
        this.clientRPCs.delete(name);
        this.logger.debug("Unregistered client RPC: ".concat(name));
    };
    RPCManager.prototype.unregisterServerRPC = function (name) {
        this.serverRPCs.delete(name);
        this.logger.debug("Unregistered server RPC: ".concat(name));
    };
    RPCManager.prototype.callClient = function (name) {
        var _a;
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        var rpc = this.clientRPCs.get(name);
        if (!rpc) {
            this.logger.warn("Client RPC not found: ".concat(name));
            return;
        }
        var call = {
            id: this.generateId(),
            name: name,
            args: args,
            reliable: (_a = rpc.reliable) !== null && _a !== void 0 ? _a : true,
            timestamp: Date.now()
        };
        try {
            rpc.handler.apply(rpc, args);
            this.emit("rpcCalled", call);
        }
        catch (error) {
            this.logger.error("Client RPC error: ".concat(name), error);
            this.emit("rpcError", call, error);
        }
    };
    RPCManager.prototype.callServer = function (name) {
        var _a;
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        var rpc = this.serverRPCs.get(name);
        if (!rpc) {
            this.logger.warn("Server RPC not found: ".concat(name));
            return;
        }
        var call = {
            id: this.generateId(),
            name: name,
            args: args,
            reliable: (_a = rpc.reliable) !== null && _a !== void 0 ? _a : true,
            timestamp: Date.now()
        };
        try {
            rpc.handler.apply(rpc, args);
            this.emit("rpcCalled", call);
        }
        catch (error) {
            this.logger.error("Server RPC error: ".concat(name), error);
            this.emit("rpcError", call, error);
        }
    };
    RPCManager.prototype.broadcast = function (name) {
        var _a;
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        var rpc = this.serverRPCs.get(name);
        if (!rpc) {
            this.logger.warn("Server RPC not found: ".concat(name));
            return;
        }
        var call = {
            id: this.generateId(),
            name: name,
            args: args,
            reliable: (_a = rpc.reliable) !== null && _a !== void 0 ? _a : true,
            timestamp: Date.now()
        };
        this.emit("rpcBroadcast", call);
    };
    RPCManager.prototype.generateId = function () {
        return "rpc-".concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9));
    };
    return RPCManager;
}(events_1.EventEmitter));
exports.RPCManager = RPCManager;
