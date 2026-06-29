"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneSerializer = void 0;
var SceneSerializer = /** @class */ (function () {
    function SceneSerializer() {
    }
    SceneSerializer.prototype.serialize = function (scene) {
        return JSON.stringify(scene, null, 2);
    };
    SceneSerializer.prototype.deserialize = function (data) {
        try {
            return JSON.parse(data);
        }
        catch (error) {
            console.error("Failed to deserialize scene: ".concat(error.message));
            return null;
        }
    };
    SceneSerializer.prototype.export = function (scene, format) {
        if (format === "json") {
            return this.serialize(scene);
        }
        return Buffer.from(this.serialize(scene));
    };
    SceneSerializer.prototype.import = function (data) {
        var str = data instanceof Buffer ? data.toString("utf8") : data;
        return this.deserialize(str);
    };
    return SceneSerializer;
}());
exports.SceneSerializer = SceneSerializer;
