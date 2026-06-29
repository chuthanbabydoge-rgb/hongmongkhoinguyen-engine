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
exports.NetworkEntity = void 0;
var events_1 = require("events");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var NetworkEntity = /** @class */ (function (_super) {
    __extends(NetworkEntity, _super);
    function NetworkEntity(id) {
        var _this = _super.call(this) || this;
        _this.destroyed = false;
        _this.id = id;
        _this.logger = new NetworkLogger_js_1.NetworkLogger();
        return _this;
    }
    NetworkEntity.prototype.spawn = function () {
        this.logger.info("Spawning entity: ".concat(this.id));
        this.emit("spawned", this.id);
    };
    NetworkEntity.prototype.despawn = function () {
        this.logger.info("Despawning entity: ".concat(this.id));
        this.emit("despawned", this.id);
    };
    NetworkEntity.prototype.destroy = function () {
        if (this.destroyed) {
            return;
        }
        this.despawn();
        this.destroyed = true;
        this.emit("destroyed", this.id);
    };
    NetworkEntity.prototype.isDestroyed = function () {
        return this.destroyed;
    };
    NetworkEntity.prototype.tick = function (deltaTime) {
        if (this.destroyed) {
            return;
        }
        this.emit("tick", deltaTime);
    };
    return NetworkEntity;
}(events_1.EventEmitter));
exports.NetworkEntity = NetworkEntity;
