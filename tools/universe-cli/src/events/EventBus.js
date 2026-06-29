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
exports.EventBus = void 0;
var EventRegistry_js_1 = require("./EventRegistry.js");
var EventLogger_js_1 = require("./EventLogger.js");
var EventBus = /** @class */ (function () {
    function EventBus() {
        this.registry = new EventRegistry_js_1.EventRegistry();
        this.middlewares = [];
        this.logger = new EventLogger_js_1.EventLogger();
        this.idCounter = 0;
    }
    EventBus.prototype.generateId = function () {
        return "evt_".concat(++this.idCounter, "_").concat(Date.now());
    };
    EventBus.prototype.emit = function (eventType, data, source, priority) {
        if (priority === void 0) { priority = "normal"; }
        var event = {
            type: eventType,
            timestamp: Date.now(),
            data: data,
            source: source,
            priority: priority,
            id: this.generateId()
        };
        this.logger.log("emit", eventType, event.id);
        var subscriptions = this.registry.get(eventType);
        for (var _i = 0, subscriptions_1 = subscriptions; _i < subscriptions_1.length; _i++) {
            var subscription = subscriptions_1[_i];
            try {
                subscription.listener(event);
                if (subscription.once) {
                    this.registry.unsubscribe(eventType, subscription.id);
                }
            }
            catch (error) {
                this.logger.error(eventType, error);
            }
        }
        return event.id;
    };
    EventBus.prototype.emitAsync = function (eventType_1, data_1, source_1) {
        return __awaiter(this, arguments, void 0, function (eventType, data, source, priority) {
            var event;
            var _this = this;
            if (priority === void 0) { priority = "normal"; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        event = {
                            type: eventType,
                            timestamp: Date.now(),
                            data: data,
                            source: source,
                            priority: priority,
                            id: this.generateId()
                        };
                        this.logger.log("emitAsync", eventType, event.id);
                        return [4 /*yield*/, this.runMiddlewares(event, function () { return __awaiter(_this, void 0, void 0, function () {
                                var subscriptions, _i, subscriptions_2, subscription, error_1;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            subscriptions = this.registry.get(eventType);
                                            _i = 0, subscriptions_2 = subscriptions;
                                            _a.label = 1;
                                        case 1:
                                            if (!(_i < subscriptions_2.length)) return [3 /*break*/, 6];
                                            subscription = subscriptions_2[_i];
                                            _a.label = 2;
                                        case 2:
                                            _a.trys.push([2, 4, , 5]);
                                            return [4 /*yield*/, subscription.listener(event)];
                                        case 3:
                                            _a.sent();
                                            if (subscription.once) {
                                                this.registry.unsubscribe(eventType, subscription.id);
                                            }
                                            return [3 /*break*/, 5];
                                        case 4:
                                            error_1 = _a.sent();
                                            this.logger.error(eventType, error_1);
                                            return [3 /*break*/, 5];
                                        case 5:
                                            _i++;
                                            return [3 /*break*/, 1];
                                        case 6: return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, event.id];
                }
            });
        });
    };
    EventBus.prototype.on = function (eventType, listener, priority) {
        if (priority === void 0) { priority = "normal"; }
        var subscription = {
            listener: listener,
            once: false,
            priority: priority,
            id: this.generateId()
        };
        this.registry.subscribe(eventType, subscription);
        this.logger.log("subscribe", eventType, subscription.id);
        return subscription.id;
    };
    EventBus.prototype.once = function (eventType, listener, priority) {
        if (priority === void 0) { priority = "normal"; }
        var subscription = {
            listener: listener,
            once: true,
            priority: priority,
            id: this.generateId()
        };
        this.registry.subscribe(eventType, subscription);
        this.logger.log("subscribeOnce", eventType, subscription.id);
        return subscription.id;
    };
    EventBus.prototype.off = function (eventType, subscriptionId) {
        this.registry.unsubscribe(eventType, subscriptionId);
        this.logger.log("unsubscribe", eventType, subscriptionId);
    };
    EventBus.prototype.removeAll = function (eventType) {
        this.registry.clear(eventType);
        this.logger.log("removeAll", eventType !== null && eventType !== void 0 ? eventType : "all", "");
    };
    EventBus.prototype.listenerCount = function (eventType) {
        return this.registry.count(eventType);
    };
    EventBus.prototype.listeners = function (eventType) {
        return this.registry.get(eventType).map(function (sub) { return sub.id; });
    };
    EventBus.prototype.use = function (middleware) {
        this.middlewares.push(middleware);
    };
    EventBus.prototype.runMiddlewares = function (event, callback) {
        return __awaiter(this, void 0, void 0, function () {
            var index, next;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        index = 0;
                        next = function () { return __awaiter(_this, void 0, void 0, function () {
                            var middleware;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!(index < this.middlewares.length)) return [3 /*break*/, 2];
                                        middleware = this.middlewares[index++];
                                        return [4 /*yield*/, middleware(event, next)];
                                    case 1:
                                        _a.sent();
                                        return [3 /*break*/, 4];
                                    case 2: return [4 /*yield*/, callback()];
                                    case 3:
                                        _a.sent();
                                        _a.label = 4;
                                    case 4: return [2 /*return*/];
                                }
                            });
                        }); };
                        return [4 /*yield*/, next()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    return EventBus;
}());
exports.EventBus = EventBus;
