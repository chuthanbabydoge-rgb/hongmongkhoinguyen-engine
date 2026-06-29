"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.BehaviorLeaf = void 0;
var BehaviorNode_js_1 = require("./BehaviorNode.js");
var BehaviorLeaf = /** @class */ (function (_super) {
    __extends(BehaviorLeaf, _super);
    function BehaviorLeaf(id, name, type) {
        return _super.call(this, id, name, type) || this;
    }
    BehaviorLeaf.prototype.tick = function (agent, deltaTime) {
        if (!this.enabled) {
            return BehaviorNode_js_1.NodeStatus.Failure;
        }
        return this.execute(agent, deltaTime);
    };
    return BehaviorLeaf;
}(BehaviorNode_js_1.BehaviorNode));
exports.BehaviorLeaf = BehaviorLeaf;
