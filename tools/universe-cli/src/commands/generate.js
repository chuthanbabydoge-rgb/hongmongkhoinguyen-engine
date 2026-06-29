"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../registry/index.js");
exports.generateCommand = new commander_1.Command("generate")
    .description("Generate Hồng Mông Khởi Nguyên resources");
exports.generateCommand
    .command("engine")
    .description("Generate a new engine")
    .argument("<name>")
    .action(function (name) {
    index_js_1.registry.run("engine", name);
});
exports.generateCommand
    .command("service")
    .description("Generate a new service")
    .argument("<name>")
    .action(function (name) {
    index_js_1.registry.run("service", name);
});
exports.generateCommand
    .command("plugin")
    .description("Generate a new plugin")
    .argument("<name>")
    .action(function (name) {
    index_js_1.registry.run("plugin", name);
});
exports.generateCommand
    .command("sdk")
    .description("Generate a new sdk")
    .argument("<name>")
    .action(function (name) {
    index_js_1.registry.run("sdk", name);
});
exports.generateCommand
    .command("project")
    .description("Generate a new project")
    .argument("<name>")
    .action(function (name) {
    index_js_1.registry.run("project", name);
});
