"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateLogger = void 0;
var TemplateLogger = /** @class */ (function () {
    function TemplateLogger(templateId) {
        this.prefix = "[template:".concat(templateId, "]");
    }
    TemplateLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    TemplateLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    TemplateLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    TemplateLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    TemplateLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    TemplateLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return TemplateLogger;
}());
exports.TemplateLogger = TemplateLogger;
