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
exports.SDKGenerator = void 0;
var BaseGenerator_js_1 = require("./base/BaseGenerator.js");
var ProjectGenerator_js_1 = require("./ProjectGenerator.js");
var SDKGenerator = /** @class */ (function (_super) {
    __extends(SDKGenerator, _super);
    function SDKGenerator() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.type = "sdk";
        _this.builder = new ProjectGenerator_js_1.ProjectBuilder();
        return _this;
    }
    SDKGenerator.prototype.generate = function (name) {
        this.builder.generate(name, {
            output: "packages",
            suffix: "SDK",
            readmeTitle: "SDK"
        });
    };
    return SDKGenerator;
}(BaseGenerator_js_1.BaseGenerator));
exports.SDKGenerator = SDKGenerator;
