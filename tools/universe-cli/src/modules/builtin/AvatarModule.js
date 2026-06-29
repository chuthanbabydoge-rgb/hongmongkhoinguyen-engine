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
var AvatarModule = /** @class */ (function (_super) {
    __extends(AvatarModule, _super);
    function AvatarModule() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.id = "avatar";
        _this.name = "Avatar";
        _this.description = "Manages avatar creation and customization.";
        _this.version = "1.0.0";
        _this.author = "HongMongKhoiNguyen";
        _this.dependencies = ["account"];
        _this.tags = ["avatar", "character", "customization"];
        _this.category = "experience";
        return _this;
    }
    return AvatarModule;
}(BaseModule_js_1.BaseModule));
exports.default = AvatarModule;
