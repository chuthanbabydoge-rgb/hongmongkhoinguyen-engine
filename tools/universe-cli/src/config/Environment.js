"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnvironmentManager = void 0;
var EnvironmentManager = /** @class */ (function () {
    function EnvironmentManager() {
        this.currentEnvironment = "development";
    }
    EnvironmentManager.getInstance = function () {
        if (!EnvironmentManager.instance) {
            EnvironmentManager.instance = new EnvironmentManager();
        }
        return EnvironmentManager.instance;
    };
    EnvironmentManager.prototype.setEnvironment = function (env) {
        this.currentEnvironment = env;
    };
    EnvironmentManager.prototype.getEnvironment = function () {
        return this.currentEnvironment;
    };
    EnvironmentManager.prototype.isDevelopment = function () {
        return this.currentEnvironment === "development";
    };
    EnvironmentManager.prototype.isTesting = function () {
        return this.currentEnvironment === "testing";
    };
    EnvironmentManager.prototype.isStaging = function () {
        return this.currentEnvironment === "staging";
    };
    EnvironmentManager.prototype.isProduction = function () {
        return this.currentEnvironment === "production";
    };
    EnvironmentManager.fromNodeEnv = function () {
        var env = process.env.NODE_ENV;
        if (env === "development" || env === "testing" || env === "staging" || env === "production") {
            return env;
        }
        return "development";
    };
    return EnvironmentManager;
}());
exports.EnvironmentManager = EnvironmentManager;
