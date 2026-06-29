"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkState = exports.NetworkRole = exports.NetworkMode = void 0;
var NetworkMode;
(function (NetworkMode) {
    NetworkMode["SinglePlayer"] = "single-player";
    NetworkMode["Multiplayer"] = "multiplayer";
    NetworkMode["ListenServer"] = "listen-server";
    NetworkMode["DedicatedServer"] = "dedicated-server";
    NetworkMode["MMOServer"] = "mmo-server";
})(NetworkMode || (exports.NetworkMode = NetworkMode = {}));
var NetworkRole;
(function (NetworkRole) {
    NetworkRole["None"] = "none";
    NetworkRole["Host"] = "host";
    NetworkRole["Client"] = "client";
    NetworkRole["Server"] = "server";
})(NetworkRole || (exports.NetworkRole = NetworkRole = {}));
var NetworkState;
(function (NetworkState) {
    NetworkState["Disconnected"] = "disconnected";
    NetworkState["Connecting"] = "connecting";
    NetworkState["Connected"] = "connected";
    NetworkState["Disconnecting"] = "disconnecting";
    NetworkState["Error"] = "error";
})(NetworkState || (exports.NetworkState = NetworkState = {}));
