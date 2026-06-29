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
exports.PluginManager = exports.PluginEvents = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var PluginRegistry_js_1 = require("./PluginRegistry.js");
var PluginLoader_js_1 = require("./PluginLoader.js");
var PluginInstaller_js_1 = require("./PluginInstaller.js");
var PluginLifecycle_js_1 = require("./PluginLifecycle.js");
var PluginPermission_js_1 = require("./PluginPermission.js");
var PluginDependency_js_1 = require("./PluginDependency.js");
var PluginContext_js_1 = require("./PluginContext.js");
var EventManager_js_1 = require("../events/EventManager.js");
var PackageManager_js_1 = require("../package/PackageManager.js");
var ConfigurationManager_js_1 = require("../config/ConfigurationManager.js");
var Container_js_1 = require("../container/Container.js");
exports.PluginEvents = {
    PluginLoading: "plugin.loading",
    PluginLoaded: "plugin.loaded",
    PluginActivated: "plugin.activated",
    PluginDeactivated: "plugin.deactivated",
    PluginUnloaded: "plugin.unloaded",
    PluginError: "plugin.error"
};
var PluginManager = /** @class */ (function () {
    function PluginManager(pluginRoot, container) {
        this.pluginRoot = pluginRoot;
        this.container = container;
        this.registry = new PluginRegistry_js_1.PluginRegistry();
        this.loader = new PluginLoader_js_1.PluginLoader();
        this.lifecycle = new PluginLifecycle_js_1.PluginLifecycleManager();
        this.permissions = new PluginPermission_js_1.PluginPermissionManager();
        this.dependencyResolver = new PluginDependency_js_1.PluginDependencyResolver();
        this.loadedPlugins = new Map();
        var packageManager = PackageManager_js_1.PackageManager.getInstance();
        this.installer = new PluginInstaller_js_1.PluginInstaller(packageManager);
    }
    PluginManager.getInstance = function (pluginRoot, container) {
        if (!PluginManager.instance) {
            PluginManager.instance = new PluginManager(pluginRoot !== null && pluginRoot !== void 0 ? pluginRoot : node_path_1.default.join(process.cwd(), "plugins"), container !== null && container !== void 0 ? container : new Container_js_1.Container());
        }
        return PluginManager.instance;
    };
    PluginManager.reset = function () {
        PluginManager.instance = new PluginManager(node_path_1.default.join(process.cwd(), "plugins"), new Container_js_1.Container());
    };
    PluginManager.prototype.discover = function () {
        if (!node_fs_1.default.existsSync(this.pluginRoot)) {
            return [];
        }
        var plugins = [];
        var entries = node_fs_1.default.readdirSync(this.pluginRoot, { withFileTypes: true });
        for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
            var entry = entries_1[_i];
            if (entry.isDirectory() && !entry.name.startsWith(".")) {
                var pluginPath = node_path_1.default.join(this.pluginRoot, entry.name);
                var plugin = this.loader.load(pluginPath);
                if (plugin) {
                    plugins.push(plugin);
                }
            }
        }
        return plugins;
    };
    PluginManager.prototype.load = function (pluginName) {
        return __awaiter(this, void 0, void 0, function () {
            var pluginPath, plugin;
            return __generator(this, function (_a) {
                EventManager_js_1.EventManager.getInstance().emit(exports.PluginEvents.PluginLoading, { name: pluginName }, "PluginManager");
                pluginPath = node_path_1.default.join(this.pluginRoot, pluginName);
                plugin = this.loader.load(pluginPath);
                if (!plugin) {
                    EventManager_js_1.EventManager.getInstance().emit(exports.PluginEvents.PluginError, { name: pluginName, error: "Failed to load plugin" }, "PluginManager");
                    return [2 /*return*/, false];
                }
                this.registry.register(plugin);
                this.permissions.grant(pluginName, plugin.permissions);
                this.lifecycle.transition(pluginName, "unloaded", "loaded");
                EventManager_js_1.EventManager.getInstance().emit(exports.PluginEvents.PluginLoaded, { name: pluginName }, "PluginManager");
                return [2 /*return*/, true];
            });
        });
    };
    PluginManager.prototype.activate = function (pluginName) {
        return __awaiter(this, void 0, void 0, function () {
            var plugin, api, context, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        plugin = this.registry.get(pluginName);
                        if (!plugin || !plugin.enabled) {
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.loader.loadAPI(plugin)];
                    case 1:
                        api = _a.sent();
                        if (!api) {
                            EventManager_js_1.EventManager.getInstance().emit(exports.PluginEvents.PluginError, { name: pluginName, error: "Failed to load plugin API" }, "PluginManager");
                            return [2 /*return*/, false];
                        }
                        context = this.createContext(plugin);
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, api.activate(context)];
                    case 3:
                        _a.sent();
                        this.loadedPlugins.set(pluginName, api);
                        this.lifecycle.transition(pluginName, "loaded", "activated");
                        plugin.state = "activated";
                        EventManager_js_1.EventManager.getInstance().emit(exports.PluginEvents.PluginActivated, { name: pluginName }, "PluginManager");
                        return [2 /*return*/, true];
                    case 4:
                        error_1 = _a.sent();
                        EventManager_js_1.EventManager.getInstance().emit(exports.PluginEvents.PluginError, { name: pluginName, error: error_1.message }, "PluginManager");
                        return [2 /*return*/, false];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    PluginManager.prototype.deactivate = function (pluginName) {
        return __awaiter(this, void 0, void 0, function () {
            var plugin, api, context, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        plugin = this.registry.get(pluginName);
                        api = this.loadedPlugins.get(pluginName);
                        if (!plugin || !api) {
                            return [2 /*return*/, false];
                        }
                        context = this.createContext(plugin);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, api.deactivate(context)];
                    case 2:
                        _a.sent();
                        this.loadedPlugins.delete(pluginName);
                        this.lifecycle.transition(pluginName, "activated", "deactivated");
                        plugin.state = "deactivated";
                        EventManager_js_1.EventManager.getInstance().emit(exports.PluginEvents.PluginDeactivated, { name: pluginName }, "PluginManager");
                        return [2 /*return*/, true];
                    case 3:
                        error_2 = _a.sent();
                        EventManager_js_1.EventManager.getInstance().emit(exports.PluginEvents.PluginError, { name: pluginName, error: error_2.message }, "PluginManager");
                        return [2 /*return*/, false];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    PluginManager.prototype.unload = function (pluginName) {
        return __awaiter(this, void 0, void 0, function () {
            var api, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        api = this.loadedPlugins.get(pluginName);
                        if (!api) return [3 /*break*/, 5];
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, api.dispose()];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        error_3 = _a.sent();
                        console.error("Error disposing plugin ".concat(pluginName, ": ").concat(error_3.message));
                        return [3 /*break*/, 4];
                    case 4:
                        this.loadedPlugins.delete(pluginName);
                        _a.label = 5;
                    case 5:
                        this.permissions.revoke(pluginName);
                        this.lifecycle.transition(pluginName, "deactivated", "unloaded");
                        this.registry.unregister(pluginName);
                        EventManager_js_1.EventManager.getInstance().emit(exports.PluginEvents.PluginUnloaded, { name: pluginName }, "PluginManager");
                        return [2 /*return*/, true];
                }
            });
        });
    };
    PluginManager.prototype.enable = function (pluginName) {
        return this.registry.enable(pluginName);
    };
    PluginManager.prototype.disable = function (pluginName) {
        return this.registry.disable(pluginName);
    };
    PluginManager.prototype.list = function () {
        return this.registry.getAll();
    };
    PluginManager.prototype.info = function (pluginName) {
        return this.registry.get(pluginName);
    };
    PluginManager.prototype.install = function (pluginName, version) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.installer.install(pluginName, version)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PluginManager.prototype.uninstall = function (pluginName) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.deactivate(pluginName)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.unload(pluginName)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.installer.uninstall(pluginName)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PluginManager.prototype.createContext = function (plugin) {
        var workspaceManager = this.container.resolve("WorkspaceManager");
        var runtimeManager = this.container.resolve("RuntimeManager");
        var configurationManager = ConfigurationManager_js_1.ConfigurationManager.getInstance();
        var eventManager = EventManager_js_1.EventManager.getInstance();
        var packageManager = PackageManager_js_1.PackageManager.getInstance();
        return PluginContext_js_1.PluginContextFactory.create(workspaceManager, runtimeManager, configurationManager, eventManager, this.container, packageManager, plugin);
    };
    return PluginManager;
}());
exports.PluginManager = PluginManager;
