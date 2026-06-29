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
exports.InterestManager = exports.InterestType = void 0;
var events_1 = require("events");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var InterestType;
(function (InterestType) {
    InterestType["AOI"] = "aoi";
    InterestType["Distance"] = "distance";
    InterestType["Region"] = "region";
    InterestType["Grid"] = "grid";
    InterestType["Chunk"] = "chunk";
    InterestType["World"] = "world";
    InterestType["Team"] = "team";
    InterestType["Party"] = "party";
    InterestType["Guild"] = "guild";
})(InterestType || (exports.InterestType = InterestType = {}));
var InterestManager = /** @class */ (function (_super) {
    __extends(InterestManager, _super);
    function InterestManager() {
        var _this = _super.call(this) || this;
        _this.areas = new Map();
        _this.entityAreas = new Map();
        _this.logger = new NetworkLogger_js_1.NetworkLogger();
        return _this;
    }
    InterestManager.prototype.addArea = function (area) {
        this.areas.set(area.id, area);
        this.logger.debug("Added interest area: ".concat(area.id));
    };
    InterestManager.prototype.removeArea = function (areaId) {
        this.areas.delete(areaId);
        this.logger.debug("Removed interest area: ".concat(areaId));
    };
    InterestManager.prototype.addEntityToArea = function (entityId, areaId) {
        var areas = this.entityAreas.get(entityId) || [];
        if (!areas.includes(areaId)) {
            areas.push(areaId);
            this.entityAreas.set(entityId, areas);
        }
    };
    InterestManager.prototype.removeEntityFromArea = function (entityId, areaId) {
        var areas = this.entityAreas.get(entityId);
        if (areas) {
            var index = areas.indexOf(areaId);
            if (index >= 0) {
                areas.splice(index, 1);
            }
        }
    };
    InterestManager.prototype.getVisibleEntities = function (areaId) {
        var visible = [];
        for (var _i = 0, _a = this.entityAreas.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], entityId = _b[0], areas = _b[1];
            if (areas.includes(areaId)) {
                visible.push(entityId);
            }
        }
        return visible;
    };
    InterestManager.prototype.isEntityVisibleTo = function (entityId, areaId) {
        var areas = this.entityAreas.get(entityId);
        return areas ? areas.includes(areaId) : false;
    };
    InterestManager.prototype.tick = function (deltaTime) {
        // Update interest areas
    };
    return InterestManager;
}(events_1.EventEmitter));
exports.InterestManager = InterestManager;
