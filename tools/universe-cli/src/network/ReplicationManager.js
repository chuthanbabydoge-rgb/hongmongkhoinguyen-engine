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
exports.ReplicationManager = void 0;
var events_1 = require("events");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var ReplicationManager = /** @class */ (function (_super) {
    __extends(ReplicationManager, _super);
    function ReplicationManager() {
        var _this = _super.call(this) || this;
        _this.replicatedEntities = new Map();
        _this.logger = new NetworkLogger_js_1.NetworkLogger();
        return _this;
    }
    ReplicationManager.prototype.addEntity = function (entityId) {
        this.replicatedEntities.set(entityId, {
            entityId: entityId,
            fields: [],
            timestamp: Date.now()
        });
        this.logger.debug("Added replicated entity: ".concat(entityId));
    };
    ReplicationManager.prototype.removeEntity = function (entityId) {
        this.replicatedEntities.delete(entityId);
        this.logger.debug("Removed replicated entity: ".concat(entityId));
    };
    ReplicationManager.prototype.replicateField = function (entityId, field) {
        var data = this.replicatedEntities.get(entityId);
        if (!data) {
            this.logger.warn("Entity not found for replication: ".concat(entityId));
            return;
        }
        var existingIndex = data.fields.findIndex(function (f) { return f.name === field.name; });
        if (existingIndex >= 0) {
            data.fields[existingIndex] = field;
        }
        else {
            data.fields.push(field);
        }
        data.timestamp = Date.now();
        this.emit("fieldReplicated", entityId, field);
    };
    ReplicationManager.prototype.getReplicationData = function (entityId) {
        return this.replicatedEntities.get(entityId);
    };
    ReplicationManager.prototype.getAllReplicationData = function () {
        return Array.from(this.replicatedEntities.values());
    };
    ReplicationManager.prototype.tick = function (deltaTime) {
        for (var _i = 0, _a = this.replicatedEntities.values(); _i < _a.length; _i++) {
            var data = _a[_i];
            this.emit("replicate", data);
        }
    };
    return ReplicationManager;
}(events_1.EventEmitter));
exports.ReplicationManager = ReplicationManager;
