"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../registry/index.js");
exports.validateCommand = new commander_1.Command("validate")
    .description("Validate registry and plugin configuration")
    .action(function () {
    var result = index_js_1.universeRegistry.validate();
    if (result.valid) {
        console.log("HongMongKhoiNguyen validation passed.");
    }
    else {
        console.log("HongMongKhoiNguyen validation failed.");
        result.errors.forEach(function (error) { return console.log("- ERROR: ".concat(error)); });
        if (result.warnings.length > 0) {
            result.warnings.forEach(function (warning) { return console.log("- WARNING: ".concat(warning)); });
        }
    }
});
