"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisibilityManager = void 0;
var InterestManager_js_1 = require("./InterestManager.js");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var VisibilityManager = /** @class */ (function () {
    function VisibilityManager() {
        this.interestManager = new InterestManager_js_1.InterestManager();
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    VisibilityManager.prototype.createAOI = function (id, position, radius) {
        var area = {
            id: id,
            type: InterestManager_js_1.InterestType.AOI,
            position: position,
            radius: radius
        };
        this.interestManager.addArea(area);
    };
    VisibilityManager.prototype.createDistanceCheck = function (id, position, radius) {
        var area = {
            id: id,
            type: InterestManager_js_1.InterestType.Distance,
            position: position,
            radius: radius
        };
        this.interestManager.addArea(area);
    };
    VisibilityManager.prototype.createRegion = function (id, min, max) {
        var area = {
            id: id,
            type: InterestManager_js_1.InterestType.Region,
            position: min,
            bounds: [min, max]
        };
        this.interestManager.addArea(area);
    };
    VisibilityManager.prototype.addEntityToArea = function (entityId, areaId) {
        this.interestManager.addEntityToArea(entityId, areaId);
    };
    VisibilityManager.prototype.removeEntityFromArea = function (entityId, areaId) {
        this.interestManager.removeEntityFromArea(entityId, areaId);
    };
    VisibilityManager.prototype.getVisibleEntities = function (areaId) {
        return this.interestManager.getVisibleEntities(areaId);
    };
    VisibilityManager.prototype.isEntityVisible = function (entityId, areaId) {
        return this.interestManager.isEntityVisibleTo(entityId, areaId);
    };
    VisibilityManager.prototype.tick = function (deltaTime) {
        this.interestManager.tick(deltaTime);
    };
    return VisibilityManager;
}());
exports.VisibilityManager = VisibilityManager;
