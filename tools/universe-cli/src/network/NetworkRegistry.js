"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkRegistry = void 0;
var NetworkRegistry = /** @class */ (function () {
    function NetworkRegistry() {
    }
    NetworkRegistry.registerEntity = function (entity) {
        NetworkRegistry.entities.set(entity.id, entity);
    };
    NetworkRegistry.unregisterEntity = function (id) {
        NetworkRegistry.entities.delete(id);
    };
    NetworkRegistry.getEntity = function (id) {
        return NetworkRegistry.entities.get(id);
    };
    NetworkRegistry.getEntities = function () {
        return Array.from(NetworkRegistry.entities.values());
    };
    NetworkRegistry.registerComponent = function (component) {
        NetworkRegistry.components.set(component.id, component);
    };
    NetworkRegistry.unregisterComponent = function (id) {
        NetworkRegistry.components.delete(id);
    };
    NetworkRegistry.getComponent = function (id) {
        return NetworkRegistry.components.get(id);
    };
    NetworkRegistry.getComponents = function () {
        return Array.from(NetworkRegistry.components.values());
    };
    NetworkRegistry.registerConnection = function (connection) {
        NetworkRegistry.connections.set(connection.id, connection);
    };
    NetworkRegistry.unregisterConnection = function (id) {
        NetworkRegistry.connections.delete(id);
    };
    NetworkRegistry.getConnection = function (id) {
        return NetworkRegistry.connections.get(id);
    };
    NetworkRegistry.getConnections = function () {
        return Array.from(NetworkRegistry.connections.values());
    };
    NetworkRegistry.clear = function () {
        NetworkRegistry.entities.clear();
        NetworkRegistry.components.clear();
        NetworkRegistry.connections.clear();
    };
    NetworkRegistry.entities = new Map();
    NetworkRegistry.components = new Map();
    NetworkRegistry.connections = new Map();
    return NetworkRegistry;
}());
exports.NetworkRegistry = NetworkRegistry;
