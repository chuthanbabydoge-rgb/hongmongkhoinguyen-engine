"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectLogger = void 0;
var ProjectLogger = /** @class */ (function () {
    function ProjectLogger(projectName) {
        this.prefix = "[project:".concat(projectName, "]");
    }
    ProjectLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    ProjectLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    ProjectLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    ProjectLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    ProjectLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    ProjectLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return ProjectLogger;
}());
exports.ProjectLogger = ProjectLogger;
