"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityQuery = void 0;
var EntityQuery = /** @class */ (function () {
    function EntityQuery(entities) {
        this.entities = entities;
    }
    EntityQuery.prototype.find = function (id) {
        return this.entities.find(function (e) { return e.id === id; });
    };
    EntityQuery.prototype.findByName = function (name) {
        return this.entities.find(function (e) { return e.name === name; });
    };
    EntityQuery.prototype.findByTag = function (tag) {
        return this.entities.filter(function (e) { return e.tags.includes(tag); });
    };
    EntityQuery.prototype.findByLayer = function (layer) {
        return this.entities.filter(function (e) { return e.layer === layer; });
    };
    EntityQuery.prototype.findByComponent = function (componentType) {
        return this.entities.filter(function (e) { return e.components.some(function (c) { return c.type === componentType; }); });
    };
    EntityQuery.prototype.query = function (predicate) {
        return this.entities.filter(predicate);
    };
    EntityQuery.prototype.all = function () {
        return __spreadArray([], this.entities, true);
    };
    EntityQuery.prototype.active = function () {
        return this.entities.filter(function (e) { return e.active && e.enabled; });
    };
    EntityQuery.prototype.inactive = function () {
        return this.entities.filter(function (e) { return !e.active || !e.enabled; });
    };
    return EntityQuery;
}());
exports.EntityQuery = EntityQuery;
