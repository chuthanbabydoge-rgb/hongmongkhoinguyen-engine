"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkContext = void 0;
var NetworkManager_js_1 = require("./NetworkManager.js");
var NetworkSettings_js_1 = require("./NetworkSettings.js");
var NetworkContext = /** @class */ (function () {
    function NetworkContext() {
        this.settings = new NetworkSettings_js_1.NetworkSettings();
        this.manager = NetworkManager_js_1.NetworkManager.getInstance();
        this.config = {
            mode: "single-player",
            role: "none"
        };
    }
    NetworkContext.getInstance = function () {
        if (!NetworkContext.instance) {
            NetworkContext.instance = new NetworkContext();
        }
        return NetworkContext.instance;
    };
    NetworkContext.prototype.getManager = function () {
        return this.manager;
    };
    NetworkContext.prototype.getSettings = function () {
        return this.settings;
    };
    NetworkContext.prototype.getConfig = function () {
        return this.config;
    };
    NetworkContext.prototype.setConfig = function (config) {
        this.config = config;
    };
    NetworkContext.prototype.getClient = function () {
        return this.manager.getClient();
    };
    NetworkContext.prototype.getServer = function () {
        return this.manager.getServer();
    };
    return NetworkContext;
}());
exports.NetworkContext = NetworkContext;
