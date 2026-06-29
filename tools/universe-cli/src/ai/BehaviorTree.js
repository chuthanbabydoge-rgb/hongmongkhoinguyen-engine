"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BehaviorTree = void 0;
var BehaviorNode_js_1 = require("./BehaviorNode.js");
var BehaviorTree = /** @class */ (function () {
    function BehaviorTree(id, name) {
        this.id = id;
        this.name = name;
        this.root = null;
        this.enabled = true;
        this.tickCount = 0;
    }
    BehaviorTree.prototype.setRoot = function (node) {
        this.root = node;
    };
    BehaviorTree.prototype.getRoot = function () {
        return this.root;
    };
    BehaviorTree.prototype.tick = function (agent, deltaTime) {
        if (!this.enabled || !this.root) {
            return BehaviorNode_js_1.NodeStatus.Failure;
        }
        this.tickCount++;
        return this.root.tick(agent, deltaTime);
    };
    BehaviorTree.prototype.reset = function () {
        if (this.root) {
            this.root.reset();
        }
        this.tickCount = 0;
    };
    BehaviorTree.prototype.abort = function () {
        if (this.root) {
            this.root.abort();
        }
    };
    BehaviorTree.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    BehaviorTree.prototype.isEnabled = function () {
        return this.enabled;
    };
    BehaviorTree.prototype.getTickCount = function () {
        return this.tickCount;
    };
    BehaviorTree.prototype.clone = function () {
        var clone = new BehaviorTree(this.id, this.name);
        clone.root = this.root ? this.root.clone() : null;
        clone.enabled = this.enabled;
        clone.tickCount = this.tickCount;
        return clone;
    };
    return BehaviorTree;
}());
exports.BehaviorTree = BehaviorTree;
