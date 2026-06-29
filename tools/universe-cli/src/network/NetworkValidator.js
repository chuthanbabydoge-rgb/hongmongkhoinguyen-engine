"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkValidator = void 0;
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var NetworkValidator = /** @class */ (function () {
    function NetworkValidator() {
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    NetworkValidator.prototype.validateManager = function (manager) {
        var result = {
            valid: true,
            errors: [],
            warnings: []
        };
        if (!manager.isInitialized()) {
            result.valid = false;
            result.errors.push("NetworkManager is not initialized");
        }
        return result;
    };
    NetworkValidator.prototype.validateSettings = function (settings) {
        var result = {
            valid: true,
            errors: [],
            warnings: []
        };
        if (settings.getPort() < 1 || settings.getPort() > 65535) {
            result.valid = false;
            result.errors.push("Invalid port number");
        }
        if (settings.getMaxConnections() < 1) {
            result.valid = false;
            result.errors.push("Max connections must be at least 1");
        }
        if (settings.getTickRate() < 1) {
            result.valid = false;
            result.errors.push("Tick rate must be at least 1");
        }
        return result;
    };
    NetworkValidator.prototype.validateEntity = function (entity) {
        var result = {
            valid: true,
            errors: [],
            warnings: []
        };
        if (!entity.id || entity.id.length === 0) {
            result.valid = false;
            result.errors.push("Entity must have a valid ID");
        }
        if (entity.isDestroyed()) {
            result.warnings.push("Entity is destroyed");
        }
        return result;
    };
    return NetworkValidator;
}());
exports.NetworkValidator = NetworkValidator;
