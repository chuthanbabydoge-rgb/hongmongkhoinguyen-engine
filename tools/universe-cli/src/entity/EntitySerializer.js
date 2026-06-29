"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntitySerializer = void 0;
var EntitySerializer = /** @class */ (function () {
    function EntitySerializer() {
    }
    EntitySerializer.prototype.serialize = function (entity) {
        return JSON.stringify(entity, null, 2);
    };
    EntitySerializer.prototype.deserialize = function (data) {
        try {
            return JSON.parse(data);
        }
        catch (error) {
            console.error("Failed to deserialize entity: ".concat(error.message));
            return null;
        }
    };
    EntitySerializer.prototype.export = function (entity, format) {
        if (format === "json") {
            return this.serialize(entity);
        }
        return Buffer.from(this.serialize(entity));
    };
    EntitySerializer.prototype.import = function (data) {
        var str = data instanceof Buffer ? data.toString("utf8") : data;
        return this.deserialize(str);
    };
    return EntitySerializer;
}());
exports.EntitySerializer = EntitySerializer;
