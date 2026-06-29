"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ownership = void 0;
var Authority_js_1 = require("./Authority.js");
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var Ownership = /** @class */ (function () {
    function Ownership() {
        this.ownerships = new Map();
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    Ownership.prototype.assign = function (entityId, ownerId, authority) {
        if (authority === void 0) { authority = Authority_js_1.AuthorityMode.Server; }
        var info = {
            entityId: entityId,
            ownerId: ownerId,
            authority: authority,
            transferable: true
        };
        this.ownerships.set(entityId, info);
        this.logger.info("Assigned ownership of ".concat(entityId, " to ").concat(ownerId));
    };
    Ownership.prototype.transfer = function (entityId, newOwnerId) {
        var info = this.ownerships.get(entityId);
        if (!info || !info.transferable) {
            this.logger.warn("Cannot transfer ownership of ".concat(entityId));
            return false;
        }
        info.ownerId = newOwnerId;
        this.logger.info("Transferred ownership of ".concat(entityId, " to ").concat(newOwnerId));
        return true;
    };
    Ownership.prototype.revoke = function (entityId) {
        this.ownerships.delete(entityId);
        this.logger.info("Revoked ownership of ".concat(entityId));
    };
    Ownership.prototype.getOwner = function (entityId) {
        var info = this.ownerships.get(entityId);
        return info ? info.ownerId : undefined;
    };
    Ownership.prototype.getAuthority = function (entityId) {
        var info = this.ownerships.get(entityId);
        return info ? info.authority : undefined;
    };
    Ownership.prototype.isOwnedBy = function (entityId, ownerId) {
        var info = this.ownerships.get(entityId);
        return info ? info.ownerId === ownerId : false;
    };
    Ownership.prototype.hasAuthority = function (entityId, ownerId) {
        var info = this.ownerships.get(entityId);
        if (!info) {
            return false;
        }
        if (info.authority === Authority_js_1.AuthorityMode.Server) {
            return ownerId === "server";
        }
        return info.ownerId === ownerId;
    };
    return Ownership;
}());
exports.Ownership = Ownership;
