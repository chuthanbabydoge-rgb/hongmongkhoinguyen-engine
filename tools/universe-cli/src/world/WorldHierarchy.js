"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldHierarchy = void 0;
var WorldHierarchy = /** @class */ (function () {
    function WorldHierarchy(world) {
        this.world = world;
    }
    WorldHierarchy.prototype.findRegion = function (regionId) {
        return this.world.regions.find(function (r) { return r.id === regionId; });
    };
    WorldHierarchy.prototype.findSector = function (regionId, sectorId) {
        var region = this.findRegion(regionId);
        return region === null || region === void 0 ? void 0 : region.sectors.find(function (s) { return s.id === sectorId; });
    };
    WorldHierarchy.prototype.findChunk = function (regionId, sectorId, chunkId) {
        var sector = this.findSector(regionId, sectorId);
        return sector === null || sector === void 0 ? void 0 : sector.chunks.find(function (c) { return c.id === chunkId; });
    };
    WorldHierarchy.prototype.addRegion = function (region) {
        this.world.regions.push(region);
    };
    WorldHierarchy.prototype.removeRegion = function (regionId) {
        var index = this.world.regions.findIndex(function (r) { return r.id === regionId; });
        if (index !== -1) {
            this.world.regions.splice(index, 1);
        }
    };
    WorldHierarchy.prototype.addSector = function (regionId, sector) {
        var region = this.findRegion(regionId);
        if (region) {
            region.sectors.push(sector);
            return true;
        }
        return false;
    };
    WorldHierarchy.prototype.removeSector = function (regionId, sectorId) {
        var region = this.findRegion(regionId);
        if (region) {
            var index = region.sectors.findIndex(function (s) { return s.id === sectorId; });
            if (index !== -1) {
                region.sectors.splice(index, 1);
                return true;
            }
        }
        return false;
    };
    WorldHierarchy.prototype.addChunk = function (regionId, sectorId, chunk) {
        var sector = this.findSector(regionId, sectorId);
        if (sector) {
            sector.chunks.push(chunk);
            return true;
        }
        return false;
    };
    WorldHierarchy.prototype.removeChunk = function (regionId, sectorId, chunkId) {
        var sector = this.findSector(regionId, sectorId);
        if (sector) {
            var index = sector.chunks.findIndex(function (c) { return c.id === chunkId; });
            if (index !== -1) {
                sector.chunks.splice(index, 1);
                return true;
            }
        }
        return false;
    };
    return WorldHierarchy;
}());
exports.WorldHierarchy = WorldHierarchy;
