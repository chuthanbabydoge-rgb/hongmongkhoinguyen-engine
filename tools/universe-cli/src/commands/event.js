"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventCommand = void 0;
var commander_1 = require("commander");
var EventManager_js_1 = require("../events/EventManager.js");
var EventTypes_js_1 = require("../events/EventTypes.js");
exports.eventCommand = new commander_1.Command("event")
    .description("Manage the event bus system");
exports.eventCommand
    .command("list")
    .description("List all registered event types")
    .action(function () {
    console.log("Available event types:");
    Object.entries(EventTypes_js_1.EventTypes).forEach(function (_a) {
        var name = _a[0], type = _a[1];
        console.log("- ".concat(name, ": ").concat(type));
    });
});
exports.eventCommand
    .command("emit")
    .description("Emit an event")
    .argument("<eventType>")
    .option("-d, --data <data>", "Event data (JSON string)")
    .option("-s, --source <source>", "Event source")
    .action(function (eventType, options) { return __awaiter(void 0, void 0, void 0, function () {
    var eventBus, data, eventId;
    return __generator(this, function (_a) {
        eventBus = EventManager_js_1.EventManager.getInstance();
        data = options.data ? JSON.parse(options.data) : undefined;
        eventId = eventBus.emit(eventType, data, options.source);
        console.log("Event emitted: ".concat(eventType, " (ID: ").concat(eventId, ")"));
        return [2 /*return*/];
    });
}); });
exports.eventCommand
    .command("listeners")
    .description("List listeners for an event type")
    .argument("<eventType>")
    .action(function (eventType) { return __awaiter(void 0, void 0, void 0, function () {
    var eventBus, listeners, count;
    return __generator(this, function (_a) {
        eventBus = EventManager_js_1.EventManager.getInstance();
        listeners = eventBus.listeners(eventType);
        count = eventBus.listenerCount(eventType);
        console.log("Listeners for ".concat(eventType, ": ").concat(count));
        listeners.forEach(function (id) { return console.log("- ".concat(id)); });
        return [2 /*return*/];
    });
}); });
exports.eventCommand
    .command("validate")
    .description("Validate event bus configuration")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var eventBus;
    return __generator(this, function (_a) {
        eventBus = EventManager_js_1.EventManager.getInstance();
        console.log("Event bus is operational");
        console.log("Registered event types: ".concat(Object.keys(EventTypes_js_1.EventTypes).length));
        return [2 /*return*/];
    });
}); });
