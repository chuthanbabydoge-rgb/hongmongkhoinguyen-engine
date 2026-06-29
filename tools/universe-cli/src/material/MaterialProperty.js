"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialPropertyManager = void 0;
var MaterialPropertyManager = /** @class */ (function () {
    function MaterialPropertyManager() {
        this.properties = new Map();
    }
    MaterialPropertyManager.prototype.setProperty = function (property) {
        this.properties.set(property.name, property);
    };
    MaterialPropertyManager.prototype.getProperty = function (name) {
        return this.properties.get(name);
    };
    MaterialPropertyManager.prototype.listProperties = function () {
        return Array.from(this.properties.values());
    };
    MaterialPropertyManager.prototype.clear = function () {
        this.properties.clear();
    };
    return MaterialPropertyManager;
}());
exports.MaterialPropertyManager = MaterialPropertyManager;
