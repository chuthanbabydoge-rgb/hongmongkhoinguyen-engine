"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pluginCommand = void 0;
var commander_1 = require("commander");
var PluginManager_js_1 = require("../plugin/PluginManager.js");
var PluginTemplate_js_1 = require("../plugin/PluginTemplate.js");
var PluginValidator_js_1 = require("../plugin/PluginValidator.js");
var PluginManifest_js_1 = require("../plugin/PluginManifest.js");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
exports.pluginCommand = new commander_1.Command("plugin")
    .description("Plugin management commands");
exports.pluginCommand
    .command("create")
    .description("Create a new plugin")
    .argument("<name>")
    .option("-a, --author <author>", "Plugin author")
    .option("-d, --description <description>", "Plugin description")
    .action(function (name, options) { return __awaiter(void 0, void 0, void 0, function () {
    var targetPath;
    return __generator(this, function (_a) {
        targetPath = node_path_1.default.join(process.cwd(), name);
        PluginTemplate_js_1.PluginTemplate.create(name, targetPath, options);
        console.log("Plugin created at ".concat(targetPath));
        return [2 /*return*/];
    });
}); });
exports.pluginCommand
    .command("install")
    .description("Install a plugin")
    .argument("<plugin>")
    .option("-v, --version <version>", "Plugin version")
    .action(function (pluginName, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = PluginManager_js_1.PluginManager.getInstance();
                return [4 /*yield*/, manager.install(pluginName, options.version)];
            case 1:
                _a.sent();
                console.log("Plugin ".concat(pluginName, " installed"));
                return [2 /*return*/];
        }
    });
}); });
exports.pluginCommand
    .command("uninstall")
    .description("Uninstall a plugin")
    .argument("<plugin>")
    .action(function (pluginName) { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = PluginManager_js_1.PluginManager.getInstance();
                return [4 /*yield*/, manager.uninstall(pluginName)];
            case 1:
                _a.sent();
                console.log("Plugin ".concat(pluginName, " uninstalled"));
                return [2 /*return*/];
        }
    });
}); });
exports.pluginCommand
    .command("enable")
    .description("Enable a plugin")
    .argument("<plugin>")
    .action(function (pluginName) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        manager = PluginManager_js_1.PluginManager.getInstance();
        success = manager.enable(pluginName);
        if (success) {
            console.log("Plugin ".concat(pluginName, " enabled"));
        }
        else {
            console.log("Failed to enable plugin ".concat(pluginName));
        }
        return [2 /*return*/];
    });
}); });
exports.pluginCommand
    .command("disable")
    .description("Disable a plugin")
    .argument("<plugin>")
    .action(function (pluginName) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, success;
    return __generator(this, function (_a) {
        manager = PluginManager_js_1.PluginManager.getInstance();
        success = manager.disable(pluginName);
        if (success) {
            console.log("Plugin ".concat(pluginName, " disabled"));
        }
        else {
            console.log("Failed to disable plugin ".concat(pluginName));
        }
        return [2 /*return*/];
    });
}); });
exports.pluginCommand
    .command("list")
    .description("List all plugins")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager, plugins;
    return __generator(this, function (_a) {
        manager = PluginManager_js_1.PluginManager.getInstance();
        plugins = manager.list();
        console.log("Installed plugins:");
        plugins.forEach(function (plugin) {
            var status = plugin.enabled ? "enabled" : "disabled";
            console.log("- ".concat(plugin.name, "@").concat(plugin.version, " (").concat(status, ")"));
        });
        return [2 /*return*/];
    });
}); });
exports.pluginCommand
    .command("info")
    .description("Show plugin information")
    .argument("<plugin>")
    .action(function (pluginName) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, plugin;
    return __generator(this, function (_a) {
        manager = PluginManager_js_1.PluginManager.getInstance();
        plugin = manager.info(pluginName);
        if (plugin) {
            console.log(JSON.stringify(plugin, null, 2));
        }
        else {
            console.log("Plugin not found: ".concat(pluginName));
        }
        return [2 /*return*/];
    });
}); });
exports.pluginCommand
    .command("validate")
    .description("Validate plugin manifest")
    .option("-m, --manifest <path>", "Path to hmk-plugin.json", "hmk-plugin.json")
    .action(function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var content, manifest, validator, result;
    return __generator(this, function (_a) {
        if (!node_fs_1.default.existsSync(options.manifest)) {
            console.log("Manifest file not found: ".concat(options.manifest));
            return [2 /*return*/];
        }
        content = node_fs_1.default.readFileSync(options.manifest, "utf8");
        manifest = PluginManifest_js_1.PluginManifestParser.parse(content);
        validator = new PluginValidator_js_1.PluginValidator();
        result = validator.validateManifest(manifest);
        console.log(JSON.stringify(result, null, 2));
        return [2 /*return*/];
    });
}); });
