"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BehaviorTreeBuilder = void 0;
var BehaviorTree_js_1 = require("./BehaviorTree.js");
var BehaviorNode_js_1 = require("./BehaviorNode.js");
var BehaviorSequence_js_1 = require("./BehaviorSequence.js");
var BehaviorSelector_js_1 = require("./BehaviorSelector.js");
var BehaviorParallel_js_1 = require("./BehaviorParallel.js");
var BehaviorRepeat_js_1 = require("./BehaviorRepeat.js");
var BehaviorUntilSuccess_js_1 = require("./BehaviorUntilSuccess.js");
var BehaviorUntilFailure_js_1 = require("./BehaviorUntilFailure.js");
var BehaviorAction_js_1 = require("./BehaviorAction.js");
var BehaviorCondition_js_1 = require("./BehaviorCondition.js");
var BehaviorTreeBuilder = /** @class */ (function () {
    function BehaviorTreeBuilder(id, name) {
        this.tree = new BehaviorTree_js_1.BehaviorTree(id, name);
        this.currentNode = null;
        this.nodeStack = [];
    }
    BehaviorTreeBuilder.create = function (id, name) {
        return new BehaviorTreeBuilder(id, name);
    };
    BehaviorTreeBuilder.prototype.sequence = function (id, name) {
        var node = new BehaviorSequence_js_1.BehaviorSequence(id, name);
        this.addNode(node);
        return this;
    };
    BehaviorTreeBuilder.prototype.selector = function (id, name) {
        var node = new BehaviorSelector_js_1.BehaviorSelector(id, name);
        this.addNode(node);
        return this;
    };
    BehaviorTreeBuilder.prototype.parallel = function (id, name, policy) {
        if (policy === void 0) { policy = BehaviorParallel_js_1.ParallelPolicy.RequireAll; }
        var node = new BehaviorParallel_js_1.BehaviorParallel(id, name, policy);
        this.addNode(node);
        return this;
    };
    BehaviorTreeBuilder.prototype.repeat = function (id, name, count) {
        if (count === void 0) { count = -1; }
        var node = new BehaviorRepeat_js_1.BehaviorRepeat(id, name, count);
        this.addNode(node);
        return this;
    };
    BehaviorTreeBuilder.prototype.untilSuccess = function (id, name, maxAttempts) {
        if (maxAttempts === void 0) { maxAttempts = -1; }
        var node = new BehaviorUntilSuccess_js_1.BehaviorUntilSuccess(id, name, maxAttempts);
        this.addNode(node);
        return this;
    };
    BehaviorTreeBuilder.prototype.untilFailure = function (id, name, maxAttempts) {
        if (maxAttempts === void 0) { maxAttempts = -1; }
        var node = new BehaviorUntilFailure_js_1.BehaviorUntilFailure(id, name, maxAttempts);
        this.addNode(node);
        return this;
    };
    BehaviorTreeBuilder.prototype.action = function (id, name, action) {
        var node = new BehaviorAction_js_1.BehaviorAction(id, name, action);
        this.addNode(node);
        return this;
    };
    BehaviorTreeBuilder.prototype.condition = function (id, name, condition) {
        var node = new BehaviorCondition_js_1.BehaviorCondition(id, name, condition);
        this.addNode(node);
        return this;
    };
    BehaviorTreeBuilder.prototype.end = function () {
        if (this.nodeStack.length > 0) {
            this.currentNode = this.nodeStack.pop() || null;
        }
        return this;
    };
    BehaviorTreeBuilder.prototype.addNode = function (node) {
        if (!this.currentNode) {
            this.tree.setRoot(node);
            this.currentNode = node;
            if (this.isComposite(node)) {
                this.nodeStack.push(node);
            }
        }
        else {
            this.currentNode.addChild(node);
            if (this.isComposite(node)) {
                this.nodeStack.push(this.currentNode);
                this.currentNode = node;
            }
        }
    };
    BehaviorTreeBuilder.prototype.isComposite = function (node) {
        return node.type === BehaviorNode_js_1.NodeType.Sequence ||
            node.type === BehaviorNode_js_1.NodeType.Selector ||
            node.type === BehaviorNode_js_1.NodeType.Parallel ||
            node.type === BehaviorNode_js_1.NodeType.Repeat ||
            node.type === BehaviorNode_js_1.NodeType.UntilSuccess ||
            node.type === BehaviorNode_js_1.NodeType.UntilFailure;
    };
    BehaviorTreeBuilder.prototype.build = function () {
        while (this.nodeStack.length > 0) {
            this.end();
        }
        return this.tree;
    };
    return BehaviorTreeBuilder;
}());
exports.BehaviorTreeBuilder = BehaviorTreeBuilder;
