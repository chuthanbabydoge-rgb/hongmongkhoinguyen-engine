"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventManager = void 0;
var EventBus_js_1 = require("./EventBus.js");
var EventManager = /** @class */ (function () {
    function EventManager() {
    }
    EventManager.getInstance = function () {
        if (!EventManager.instance) {
            EventManager.instance = new EventBus_js_1.EventBus();
        }
        return EventManager.instance;
    };
    EventManager.reset = function () {
        EventManager.instance = new EventBus_js_1.EventBus();
    };
    return EventManager;
}());
exports.EventManager = EventManager;
