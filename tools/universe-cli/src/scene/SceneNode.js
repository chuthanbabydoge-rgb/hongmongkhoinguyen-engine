"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneNodeImpl = void 0;
var SceneNodeImpl = /** @class */ (function () {
    function SceneNodeImpl(id, name, parentId) {
        if (parentId === void 0) { parentId = null; }
        this.children = [];
        this.components = [];
        this.enabled = true;
        this.active = true;
        this.id = id;
        this.name = name;
        this.parentId = parentId;
        this.transform = {
            position: { x: 0, y: 0, z: 0 },
            rotation: { x: 0, y: 0, z: 0, w: 1 },
            scale: { x: 1, y: 1, z: 1 }
        };
    }
    SceneNodeImpl.prototype.addChild = function (node) {
        node.parentId = this.id;
        this.children.push(node);
    };
    SceneNodeImpl.prototype.removeChild = function (nodeId) {
        var index = this.children.findIndex(function (n) { return n.id === nodeId; });
        if (index !== -1) {
            this.children[index].parentId = null;
            this.children.splice(index, 1);
        }
    };
    SceneNodeImpl.prototype.findChild = function (id) {
        if (this.id === id)
            return this;
        for (var _i = 0, _a = this.children; _i < _a.length; _i++) {
            var child = _a[_i];
            var found = child.findChild(id);
            if (found)
                return found;
        }
        return undefined;
    };
    SceneNodeImpl.prototype.findByName = function (name) {
        if (this.name === name)
            return this;
        for (var _i = 0, _a = this.children; _i < _a.length; _i++) {
            var child = _a[_i];
            var found = child.findByName(name);
            if (found)
                return found;
        }
        return undefined;
    };
    SceneNodeImpl.prototype.clone = function () {
        var node = new SceneNodeImpl("".concat(this.id, "_clone"), "".concat(this.name, "_clone"), this.parentId);
        node.transform = __assign({}, this.transform);
        node.enabled = this.enabled;
        node.active = this.active;
        node.components = this.components.map(function (c) { return (__assign({}, c)); });
        for (var _i = 0, _a = this.children; _i < _a.length; _i++) {
            var child = _a[_i];
            node.addChild(child.clone());
        }
        return node;
    };
    SceneNodeImpl.prototype.destroy = function () {
        for (var _i = 0, _a = this.children; _i < _a.length; _i++) {
            var child = _a[_i];
            child.destroy();
        }
        this.children = [];
        this.components = [];
    };
    return SceneNodeImpl;
}());
exports.SceneNodeImpl = SceneNodeImpl;
