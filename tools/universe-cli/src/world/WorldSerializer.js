"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldSerializer = void 0;
var WorldSerializer = /** @class */ (function () {
    function WorldSerializer() {
    }
    WorldSerializer.prototype.serialize = function (world) {
        return JSON.stringify(world, null, 2);
    };
    WorldSerializer.prototype.deserialize = function (data) {
        try {
            return JSON.parse(data);
        }
        catch (error) {
            console.error("Failed to deserialize world: ".concat(error.message));
            return null;
        }
    };
    WorldSerializer.prototype.export = function (world, format) {
        if (format === "json") {
            return this.serialize(world);
        }
        return Buffer.from(this.serialize(world));
    };
    WorldSerializer.prototype.import = function (data) {
        var str = data instanceof Buffer ? data.toString("utf8") : data;
        return this.deserialize(str);
    };
    return WorldSerializer;
}());
exports.WorldSerializer = WorldSerializer;
