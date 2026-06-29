"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.RendererManager = exports.RendererEvents = void 0;
var RendererRegistry_js_1 = require("./RendererRegistry.js");
var RendererFactory_js_1 = require("./RendererFactory.js");
var RendererCapabilities_js_1 = require("./RendererCapabilities.js");
var RendererStatistics_js_1 = require("./RendererStatistics.js");
var RendererValidator_js_1 = require("./RendererValidator.js");
var RendererLifecycle_js_1 = require("./RendererLifecycle.js");
var RendererAPI_js_1 = require("./RendererAPI.js");
var EventManager_js_1 = require("../events/EventManager.js");
exports.RendererEvents = {
    RendererCreated: "renderer.created",
    RendererInitialized: "renderer.initialized",
    RendererStarted: "renderer.started",
    RendererPaused: "renderer.paused",
    RendererStopped: "renderer.stopped",
    RendererDestroyed: "renderer.destroyed"
};
var RendererManager = /** @class */ (function (_super) {
    __extends(RendererManager, _super);
    function RendererManager() {
        var _this = _super.call(this) || this;
        _this.registry = new RendererRegistry_js_1.RendererRegistry();
        _this.factory = new RendererFactory_js_1.RendererFactory();
        _this.capabilities = new RendererCapabilities_js_1.RendererCapabilitiesManager();
        _this.statistics = new RendererStatistics_js_1.RendererStatistics();
        _this.validator = new RendererValidator_js_1.RendererValidator();
        _this.lifecycle = new RendererLifecycle_js_1.RendererLifecycle();
        return _this;
    }
    RendererManager.getInstance = function () {
        if (!RendererManager.instance) {
            RendererManager.instance = new RendererManager();
        }
        return RendererManager.instance;
    };
    RendererManager.reset = function () {
        RendererManager.instance = new RendererManager();
    };
    RendererManager.prototype.initialize = function () {
        this.lifecycle.setState("Initialized");
        EventManager_js_1.EventManager.getInstance().emit(exports.RendererEvents.RendererInitialized, {}, "RendererManager");
    };
    RendererManager.prototype.shutdown = function () {
        this.registry.clear();
        this.statistics.reset();
        this.lifecycle.setState("Disposed");
        EventManager_js_1.EventManager.getInstance().emit(exports.RendererEvents.RendererDestroyed, {}, "RendererManager");
    };
    RendererManager.prototype.start = function () {
        this.lifecycle.setState("Running");
        EventManager_js_1.EventManager.getInstance().emit(exports.RendererEvents.RendererStarted, {}, "RendererManager");
    };
    RendererManager.prototype.stop = function () {
        this.lifecycle.setState("Stopped");
        EventManager_js_1.EventManager.getInstance().emit(exports.RendererEvents.RendererStopped, {}, "RendererManager");
    };
    RendererManager.prototype.pause = function () {
        this.lifecycle.setState("Paused");
        EventManager_js_1.EventManager.getInstance().emit(exports.RendererEvents.RendererPaused, {}, "RendererManager");
    };
    RendererManager.prototype.resume = function () {
        this.lifecycle.setState("Running");
    };
    RendererManager.prototype.status = function () {
        return this.lifecycle.getState();
    };
    RendererManager.prototype.validate = function () {
        var valid = this.validator.validateCurrent();
        if (valid) {
            this.lifecycle.setState("Validated");
        }
        return valid;
    };
    RendererManager.prototype.getStatistics = function () {
        return this.statistics;
    };
    RendererManager.prototype.createRenderer = function (type) {
        var renderer = this.factory.create(type);
        if (renderer) {
            this.registry.register(renderer);
            EventManager_js_1.EventManager.getInstance().emit(exports.RendererEvents.RendererCreated, { rendererId: renderer.id }, "RendererManager");
        }
        return renderer;
    };
    RendererManager.prototype.destroyRenderer = function (rendererId) {
        return this.registry.unregister(rendererId);
    };
    RendererManager.prototype.getCurrentRenderer = function () {
        return this.registry.getCurrent();
    };
    RendererManager.prototype.setCurrentRenderer = function (rendererId) {
        return this.registry.setCurrent(rendererId);
    };
    return RendererManager;
}(RendererAPI_js_1.BaseRendererSDK));
exports.RendererManager = RendererManager;
