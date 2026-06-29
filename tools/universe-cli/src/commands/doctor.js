"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.doctorCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../registry/index.js");
exports.doctorCommand = new commander_1.Command("doctor")
    .description("Run a diagnostic check for the Hồng Mông Khởi Nguyên registry and plugins")
    .action(function () {
    var status = index_js_1.hongMongKhoiNguyenRegistry.getStatus();
    var validation = index_js_1.hongMongKhoiNguyenRegistry.validate();
    console.log("Hồng Mông Khởi Nguyên doctor report:");
    console.log("- Plugin root: ".concat(status.pluginRoot));
    console.log("- Total plugins: ".concat(status.pluginCount));
    console.log("- Valid plugins: ".concat(status.validPlugins));
    console.log("- Invalid plugins: ".concat(status.invalidPlugins));
    if (!validation.valid) {
        console.log("Plugin validation errors:");
        validation.errors.forEach(function (error) { return console.log("  - ".concat(error)); });
    }
    if (validation.warnings.length > 0) {
        console.log("Warnings:");
        validation.warnings.forEach(function (warning) { return console.log("  - ".concat(warning)); });
    }
    if (validation.valid) {
        console.log("Doctor check completed: OK.");
    }
    else {
        console.log("Doctor check completed: issues found.");
    }
});
