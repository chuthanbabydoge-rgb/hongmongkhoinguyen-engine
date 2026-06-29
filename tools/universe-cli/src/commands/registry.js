"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registryCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../registry/index.js");
exports.registryCommand = new commander_1.Command("registry").description("Manage the HongMongKhoiNguyen registry");
var reloadCommand = new commander_1.Command("reload")
    .description("Reload the registry and plugin definitions")
    .option("-w, --watch", "Watch the plugin directory for changes and reload automatically")
    .action(function (options) {
    var plugins = index_js_1.hongMongKhoiNguyenRegistry.loadPlugins();
    console.log("Registry reloaded. ".concat(plugins.length, " plugin(s) discovered."));
    if (options.watch) {
        var watcher = index_js_1.hongMongKhoiNguyenRegistry.watchPlugins(function (updatedPlugins) {
            console.log("HongMongKhoiNguyen plugin registry refreshed. ".concat(updatedPlugins.length, " plugin(s) discovered."));
            updatedPlugins.forEach(function (plugin) {
                console.log("- ".concat(plugin.name, " [").concat(plugin.valid ? "VALID" : "INVALID", "]"));
            });
        });
        if (watcher) {
            console.log("Watching plugin directory for changes...");
        }
    }
});
exports.registryCommand.addCommand(reloadCommand);
