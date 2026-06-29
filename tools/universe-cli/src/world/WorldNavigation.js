"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldNavigation = void 0;
var WorldNavigation = /** @class */ (function () {
    function WorldNavigation(type) {
        this.type = type;
    }
    WorldNavigation.prototype.build = function (world) {
        switch (this.type) {
            case "navmesh":
                this.buildNavMesh(world);
                break;
            case "path":
                this.buildPath(world);
                break;
            case "waypoint":
                this.buildWaypoint(world);
                break;
            case "region":
                this.buildRegion(world);
                break;
            case "portal":
                this.buildPortal(world);
                break;
        }
    };
    WorldNavigation.prototype.buildNavMesh = function (world) {
        // Build navmesh
    };
    WorldNavigation.prototype.buildPath = function (world) {
        // Build path
    };
    WorldNavigation.prototype.buildWaypoint = function (world) {
        // Build waypoint
    };
    WorldNavigation.prototype.buildRegion = function (world) {
        // Build region navigation
    };
    WorldNavigation.prototype.buildPortal = function (world) {
        // Build portal navigation
    };
    return WorldNavigation;
}());
exports.WorldNavigation = WorldNavigation;
