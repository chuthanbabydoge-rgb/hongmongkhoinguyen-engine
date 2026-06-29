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
exports.BehaviorNode = exports.NodeType = exports.NodeStatus = void 0;
var NodeStatus;
(function (NodeStatus) {
    NodeStatus["Success"] = "success";
    NodeStatus["Failure"] = "failure";
    NodeStatus["Running"] = "running";
})(NodeStatus || (exports.NodeStatus = NodeStatus = {}));
var NodeType;
(function (NodeType) {
    NodeType["Root"] = "root";
    NodeType["Composite"] = "composite";
    NodeType["Decorator"] = "decorator";
    NodeType["Leaf"] = "leaf";
    NodeType["Sequence"] = "sequence";
    NodeType["Selector"] = "selector";
    NodeType["Parallel"] = "parallel";
    NodeType["Repeat"] = "repeat";
    NodeType["UntilSuccess"] = "until_success";
    NodeType["UntilFailure"] = "until_failure";
    NodeType["Action"] = "action";
    NodeType["Condition"] = "condition";
})(NodeType || (exports.NodeType = NodeType = {}));
var BehaviorNode = /** @class */ (function () {
    function BehaviorNode(id, name, type) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.status = NodeStatus.Failure;
        this.enabled = true;
        this.parent = null;
        this.children = [];
    }
    BehaviorNode.prototype.reset = function () {
        this.status = NodeStatus.Failure;
        this.children.forEach(function (child) { return child.reset(); });
    };
    BehaviorNode.prototype.addChild = function (child) {
        child.parent = this;
        this.children.push(child);
    };
    BehaviorNode.prototype.removeChild = function (child) {
        var index = this.children.indexOf(child);
        if (index > -1) {
            this.children.splice(index, 1);
            child.parent = null;
        }
    };
    BehaviorNode.prototype.getChildren = function () {
        return __spreadArray([], this.children, true);
    };
    BehaviorNode.prototype.getChild = function (index) {
        return this.children[index] || null;
    };
    BehaviorNode.prototype.getChildCount = function () {
        return this.children.length;
    };
    BehaviorNode.prototype.setParent = function (parent) {
        this.parent = parent;
    };
    BehaviorNode.prototype.getParent = function () {
        return this.parent;
    };
    BehaviorNode.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    BehaviorNode.prototype.isEnabled = function () {
        return this.enabled;
    };
    BehaviorNode.prototype.getStatus = function () {
        return this.status;
    };
    BehaviorNode.prototype.abort = function () {
        this.status = NodeStatus.Failure;
        this.children.forEach(function (child) { return child.abort(); });
    };
    BehaviorNode.prototype.clone = function () {
        var clone = this.createClone();
        clone.status = this.status;
        clone.enabled = this.enabled;
        clone.children = this.children.map(function (child) { return child.clone(); });
        clone.children.forEach(function (child) { return child.setParent(clone); });
        return clone;
    };
    return BehaviorNode;
}());
exports.BehaviorNode = BehaviorNode;
