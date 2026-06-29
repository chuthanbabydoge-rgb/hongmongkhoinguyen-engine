"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsAPI = void 0;
var PhysicsManager_js_1 = require("./PhysicsManager.js");
var PhysicsAPI = /** @class */ (function () {
    function PhysicsAPI() {
        this.manager = PhysicsManager_js_1.PhysicsManager.getInstance();
    }
    PhysicsAPI.getInstance = function () {
        if (!PhysicsAPI.instance) {
            PhysicsAPI.instance = new PhysicsAPI();
        }
        return PhysicsAPI.instance;
    };
    PhysicsAPI.prototype.getManager = function () {
        return this.manager;
    };
    return PhysicsAPI;
}());
exports.PhysicsAPI = PhysicsAPI;
