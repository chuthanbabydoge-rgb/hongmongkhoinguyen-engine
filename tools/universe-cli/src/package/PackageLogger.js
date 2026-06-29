"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackageLogger = void 0;
var PackageLogger = /** @class */ (function () {
    function PackageLogger() {
    }
    PackageLogger.log = function (message) {
        console.log("[package] ".concat(message));
    };
    PackageLogger.info = function (message) {
        console.info("[package][info] ".concat(message));
    };
    PackageLogger.warn = function (message) {
        console.warn("[package][warn] ".concat(message));
    };
    PackageLogger.error = function (message) {
        console.error("[package][error] ".concat(message));
    };
    PackageLogger.success = function (message) {
        console.log("[package][success] ".concat(message));
    };
    return PackageLogger;
}());
exports.PackageLogger = PackageLogger;
