"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HongMongKhoiNguyenRegistry = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var logger_js_1 = require("../utils/logger.js");
var __filename = (0, node_url_1.fileURLToPath)(import.meta.url);
var __dirname = node_path_1.default.dirname(__filename);
var repoRoot = node_path_1.default.resolve(__dirname, "../../../../");
var HongMongKhoiNguyenRegistry = /** @class */ (function () {
    function HongMongKhoiNguyenRegistry() {
        this.pluginRoot = node_path_1.default.join(repoRoot, "plugins");
        this.plugins = [];
        this.loadPlugins();
    }
    Object.defineProperty(HongMongKhoiNguyenRegistry.prototype, "root", {
        get: function () {
            return repoRoot;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(HongMongKhoiNguyenRegistry.prototype, "pluginsDirectory", {
        get: function () {
            return this.pluginRoot;
        },
        enumerable: false,
        configurable: true
    });
    HongMongKhoiNguyenRegistry.prototype.loadPlugins = function () {
        this.plugins = this.discoverPlugins();
        return this.plugins;
    };
    HongMongKhoiNguyenRegistry.prototype.discoverPlugins = function () {
        var _this = this;
        if (!node_fs_1.default.existsSync(this.pluginRoot)) {
            return [];
        }
        return node_fs_1.default
            .readdirSync(this.pluginRoot, { withFileTypes: true })
            .filter(function (entry) { return entry.isDirectory() && !entry.name.startsWith("."); })
            .map(function (entry) {
            var pluginPath = node_path_1.default.join(_this.pluginRoot, entry.name);
            return _this.buildPluginInfo(entry.name, pluginPath);
        });
    };
    HongMongKhoiNguyenRegistry.prototype.buildPluginInfo = function (name, pluginPath) {
        var srcPath = node_path_1.default.join(pluginPath, "src");
        var hasSrc = node_fs_1.default.existsSync(srcPath) && node_fs_1.default.statSync(srcPath).isDirectory();
        var files = hasSrc
            ? node_fs_1.default
                .readdirSync(srcPath)
                .filter(function (file) { return file.endsWith(".ts") || file.endsWith(".js"); })
            : [];
        var valid = hasSrc && files.length > 0;
        var reason = valid
            ? undefined
            : hasSrc
                ? "Plugin source directory contains no .ts or .js files."
                : "Plugin is missing a src directory.";
        return {
            name: name,
            path: pluginPath,
            valid: valid,
            reason: reason,
            files: files
        };
    };
    HongMongKhoiNguyenRegistry.prototype.listPlugins = function () {
        return this.plugins;
    };
    HongMongKhoiNguyenRegistry.prototype.validate = function () {
        var errors = [];
        var warnings = [];
        if (!node_fs_1.default.existsSync(this.pluginRoot)) {
            warnings.push("Plugin directory not found at ".concat(this.pluginRoot));
        }
        this.plugins.forEach(function (plugin) {
            var _a;
            if (!plugin.valid) {
                errors.push("".concat(plugin.name, ": ").concat((_a = plugin.reason) !== null && _a !== void 0 ? _a : "Invalid plugin."));
            }
        });
        return {
            valid: errors.length === 0,
            errors: errors,
            warnings: warnings,
            plugins: this.plugins
        };
    };
    HongMongKhoiNguyenRegistry.prototype.getStatus = function () {
        var pluginCount = this.plugins.length;
        var validPlugins = this.plugins.filter(function (plugin) { return plugin.valid; }).length;
        var invalidPlugins = pluginCount - validPlugins;
        return {
            pluginCount: pluginCount,
            validPlugins: validPlugins,
            invalidPlugins: invalidPlugins,
            pluginRoot: this.pluginRoot
        };
    };
    HongMongKhoiNguyenRegistry.prototype.watchPlugins = function (callback) {
        var _this = this;
        if (!node_fs_1.default.existsSync(this.pluginRoot)) {
            logger_js_1.logger.warn("No plugin directory found at ".concat(this.pluginRoot, ". Watch disabled."));
            return null;
        }
        var watcher = node_fs_1.default.watch(this.pluginRoot, { recursive: true }, function () {
            _this.loadPlugins();
            callback(_this.plugins);
        });
        return watcher;
    };
    return HongMongKhoiNguyenRegistry;
}());
exports.HongMongKhoiNguyenRegistry = HongMongKhoiNguyenRegistry;
