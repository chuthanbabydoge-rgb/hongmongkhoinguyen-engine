"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityHierarchy = void 0;
var EntityHierarchy = /** @class */ (function () {
    function EntityHierarchy(root) {
        this.root = root;
    }
    EntityHierarchy.prototype.findParent = function (entity) {
        return entity.parent;
    };
    EntityHierarchy.prototype.findChildren = function (entity) {
        return entity.children;
    };
    EntityHierarchy.prototype.findSiblings = function (entity) {
        if (!entity.parent) {
            return [];
        }
        return entity.parent.children.filter(function (child) { return child.id !== entity.id; });
    };
    EntityHierarchy.prototype.findRoot = function () {
        var current = this.root;
        while (current === null || current === void 0 ? void 0 : current.parent) {
            current = current.parent;
        }
        return current !== null && current !== void 0 ? current : this.root;
    };
    EntityHierarchy.prototype.getDepth = function (entity) {
        var depth = 0;
        var current = entity;
        while (current === null || current === void 0 ? void 0 : current.parent) {
            depth++;
            current = current.parent;
        }
        return depth;
    };
    EntityHierarchy.prototype.traverse = function (callback) {
        var traverseRecursive = function (entity) {
            callback(entity);
            for (var _i = 0, _a = entity.children; _i < _a.length; _i++) {
                var child = _a[_i];
                traverseRecursive(child);
            }
        };
        traverseRecursive(this.root);
    };
    EntityHierarchy.prototype.addChild = function (parent, child) {
        child.parent = parent;
        parent.children.push(child);
    };
    EntityHierarchy.prototype.removeChild = function (parent, childId) {
        var index = parent.children.findIndex(function (c) { return c.id === childId; });
        if (index !== -1) {
            parent.children[index].parent = null;
            parent.children.splice(index, 1);
        }
    };
    EntityHierarchy.prototype.reparent = function (child, newParent) {
        if (child.parent) {
            this.removeChild(child.parent, child.id);
        }
        this.addChild(newParent, child);
    };
    return EntityHierarchy;
}());
exports.EntityHierarchy = EntityHierarchy;
