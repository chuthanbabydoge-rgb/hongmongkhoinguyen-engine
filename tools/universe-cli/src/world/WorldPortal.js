"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldPortalManager = void 0;
var WorldPortalManager = /** @class */ (function () {
    function WorldPortalManager() {
        this.portals = new Map();
    }
    WorldPortalManager.prototype.addPortal = function (portal) {
        this.portals.set(portal.id, portal);
    };
    WorldPortalManager.prototype.removePortal = function (id) {
        this.portals.delete(id);
    };
    WorldPortalManager.prototype.getPortal = function (id) {
        return this.portals.get(id);
    };
    WorldPortalManager.prototype.getPortalsByType = function (type) {
        return Array.from(this.portals.values()).filter(function (p) { return p.type === type; });
    };
    WorldPortalManager.prototype.getAllPortals = function () {
        return Array.from(this.portals.values());
    };
    WorldPortalManager.prototype.enablePortal = function (id) {
        var portal = this.portals.get(id);
        if (portal) {
            portal.enabled = true;
        }
    };
    WorldPortalManager.prototype.disablePortal = function (id) {
        var portal = this.portals.get(id);
        if (portal) {
            portal.enabled = false;
        }
    };
    return WorldPortalManager;
}());
exports.WorldPortalManager = WorldPortalManager;
