"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneHierarchy = void 0;
var SceneHierarchy = /** @class */ (function () {
    function SceneHierarchy(rootNode) {
        this.rootNode = rootNode;
    }
    SceneHierarchy.prototype.addChild = function (parentId, node) {
        var parent = this.rootNode.findChild(parentId);
        if (parent) {
            parent.addChild(node);
            return true;
        }
        return false;
    };
    SceneHierarchy.prototype.removeChild = function (parentId, nodeId) {
        var parent = this.rootNode.findChild(parentId);
        if (parent) {
            parent.removeChild(nodeId);
            return true;
        }
        return false;
    };
    SceneHierarchy.prototype.moveChild = function (fromParentId, toParentId, nodeId) {
        var fromParent = this.rootNode.findChild(fromParentId);
        var toParent = this.rootNode.findChild(toParentId);
        var node = this.rootNode.findChild(nodeId);
        if (fromParent && toParent && node) {
            fromParent.removeChild(nodeId);
            toParent.addChild(node);
            return true;
        }
        return false;
    };
    SceneHierarchy.prototype.findNode = function (id) {
        return this.rootNode.findChild(id);
    };
    SceneHierarchy.prototype.findByName = function (name) {
        return this.rootNode.findByName(name);
    };
    SceneHierarchy.prototype.cloneNode = function (nodeId) {
        var node = this.rootNode.findChild(nodeId);
        return node === null || node === void 0 ? void 0 : node.clone();
    };
    SceneHierarchy.prototype.destroyNode = function (nodeId) {
        var node = this.rootNode.findChild(nodeId);
        if (node) {
            node.destroy();
            return true;
        }
        return false;
    };
    return SceneHierarchy;
}());
exports.SceneHierarchy = SceneHierarchy;
