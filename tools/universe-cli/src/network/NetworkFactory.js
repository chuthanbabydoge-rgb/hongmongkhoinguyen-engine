"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkFactory = void 0;
var NetworkEntity_js_1 = require("./NetworkEntity.js");
var NetworkComponent_js_1 = require("./NetworkComponent.js");
var Connection_js_1 = require("./Connection.js");
var UDPTransport_js_1 = require("./UDPTransport.js");
var TCPTransport_js_1 = require("./TCPTransport.js");
var WebSocketTransport_js_1 = require("./WebSocketTransport.js");
var NetworkFactory = /** @class */ (function () {
    function NetworkFactory() {
    }
    NetworkFactory.createEntity = function (id) {
        return new NetworkEntity_js_1.NetworkEntity(id);
    };
    NetworkFactory.createComponent = function (id, type) {
        return new NetworkComponent_js_1.NetworkComponent(id, type);
    };
    NetworkFactory.createConnection = function (host, port, transportType) {
        if (transportType === void 0) { transportType = "udp"; }
        var transport = NetworkFactory.createTransport(transportType);
        return new Connection_js_1.Connection(host, port, transport);
    };
    NetworkFactory.createTransport = function (type) {
        switch (type) {
            case "udp":
                return new UDPTransport_js_1.UDPTransport();
            case "tcp":
                return new TCPTransport_js_1.TCPTransport();
            case "websocket":
                return new WebSocketTransport_js_1.WebSocketTransport();
            default:
                return new UDPTransport_js_1.UDPTransport();
        }
    };
    return NetworkFactory;
}());
exports.NetworkFactory = NetworkFactory;
