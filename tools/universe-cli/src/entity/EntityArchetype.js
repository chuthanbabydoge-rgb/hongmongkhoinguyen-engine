"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityArchetypeManager = void 0;
var EntityArchetypeManager = /** @class */ (function () {
    function EntityArchetypeManager() {
        this.archetypes = new Map();
    }
    EntityArchetypeManager.prototype.createArchetype = function (id, name, components) {
        var archetype = {
            id: id,
            name: name,
            components: components
        };
        this.archetypes.set(id, archetype);
        return archetype;
    };
    EntityArchetypeManager.prototype.getArchetype = function (id) {
        return this.archetypes.get(id);
    };
    EntityArchetypeManager.prototype.listArchetypes = function () {
        return Array.from(this.archetypes.values());
    };
    EntityArchetypeManager.prototype.removeArchetype = function (id) {
        this.archetypes.delete(id);
    };
    EntityArchetypeManager.prototype.matches = function (entity, archetype) {
        var entityComponentTypes = entity.map(function (c) { return c.type; });
        return archetype.components.every(function (comp) { return entityComponentTypes.includes(comp); });
    };
    return EntityArchetypeManager;
}());
exports.EntityArchetypeManager = EntityArchetypeManager;
