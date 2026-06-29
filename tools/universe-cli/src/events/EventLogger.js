"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventLogger = void 0;
var EventLogger = /** @class */ (function () {
    function EventLogger() {
    }
    EventLogger.prototype.log = function (action, eventType, id) {
        console.log("[event][".concat(action, "] ").concat(eventType, " (").concat(id, ")"));
    };
    EventLogger.prototype.error = function (eventType, error) {
        console.error("[event][error] ".concat(eventType, ": ").concat(error.message));
    };
    return EventLogger;
}());
exports.EventLogger = EventLogger;
