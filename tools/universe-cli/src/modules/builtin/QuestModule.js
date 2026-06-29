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
var BaseModule_js_1 = require("../BaseModule.js");
var QuestModule = /** @class */ (function (_super) {
    __extends(QuestModule, _super);
    function QuestModule() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "quest";
        _this.name = "Quest";
        _this.description = "Quest and mission systems for players.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.dependencies = ["npc"];
        _this.tags = ["quest", "mission", "objectives"];
        _this.category = "gameplay";
        return _this;
    }
    return QuestModule;
}(BaseModule_js_1.BaseModule));
exports.default = QuestModule;
