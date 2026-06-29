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
exports.NetworkComponent = exports.ComponentType = void 0;
var events_1 = require("events");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var ComponentType;
(function (ComponentType) {
    ComponentType["Transform"] = "transform";
    ComponentType["Animator"] = "animator";
    ComponentType["Physics"] = "physics";
    ComponentType["Custom"] = "custom";
})(ComponentType || (exports.ComponentType = ComponentType = {}));
var NetworkComponent = /** @class */ (function (_super) {
    __extends(NetworkComponent, _super);
    function NetworkComponent(id, type) {
        var _this = _super.call(this) || this;
        _this.destroyed = false;
        _this.id = id;
        _this.type = type;
        _this.logger = new NetworkLogger_js_1.NetworkLogger();
        return _this;
    }
    NetworkComponent.prototype.sync = function (data) {
        this.logger.debug("Syncing component ".concat(this.id, " of type ").concat(this.type));
        this.emit("sync", data);
    };
    NetworkComponent.prototype.destroy = function () {
        if (this.destroyed) {
            return;
        }
        this.destroyed = true;
        this.emit("destroyed", this.id);
    };
    NetworkComponent.prototype.isDestroyed = function () {
        return this.destroyed;
    };
    return NetworkComponent;
}(events_1.EventEmitter));
exports.NetworkComponent = NetworkComponent;
