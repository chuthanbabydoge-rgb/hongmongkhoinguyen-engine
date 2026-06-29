"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldTerrain = void 0;
var WorldTerrain = /** @class */ (function () {
    function WorldTerrain(type) {
        this.type = type;
    }
    WorldTerrain.prototype.generate = function (world) {
        switch (this.type) {
            case "heightmap":
                this.generateHeightmap(world);
                break;
            case "voxel":
                this.generateVoxel(world);
                break;
            case "procedural":
                this.generateProcedural(world);
                break;
            case "mesh":
                this.generateMesh(world);
                break;
        }
    };
    WorldTerrain.prototype.generateHeightmap = function (world) {
        // Heightmap terrain generation
    };
    WorldTerrain.prototype.generateVoxel = function (world) {
        // Voxel terrain generation
    };
    WorldTerrain.prototype.generateProcedural = function (world) {
        // Procedural terrain generation
    };
    WorldTerrain.prototype.generateMesh = function (world) {
        // Mesh terrain generation
    };
    return WorldTerrain;
}());
exports.WorldTerrain = WorldTerrain;
