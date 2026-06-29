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
exports.FrameworkManager = exports.FrameworkEvents = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var FrameworkRegistry_js_1 = require("./FrameworkRegistry.js");
var FrameworkLoader_js_1 = require("./FrameworkLoader.js");
var FrameworkInstaller_js_1 = require("./FrameworkInstaller.js");
var FrameworkLifecycle_js_1 = require("./FrameworkLifecycle.js");
var FrameworkValidator_js_1 = require("./FrameworkValidator.js");
var FrameworkDependency_js_1 = require("./FrameworkDependency.js");
var FrameworkContext_js_1 = require("./FrameworkContext.js");
var EventManager_js_1 = require("../events/EventManager.js");
var PackageManager_js_1 = require("../package/PackageManager.js");
var ConfigurationManager_js_1 = require("../config/ConfigurationManager.js");
var Container_js_1 = require("../container/Container.js");
var PluginManager_js_1 = require("../plugin/PluginManager.js");
exports.FrameworkEvents = {
    FrameworkCreated: "framework.created",
    FrameworkLoaded: "framework.loaded",
    FrameworkValidated: "framework.validated",
    FrameworkInstalled: "framework.installed",
    FrameworkInitialized: "framework.initialized",
    FrameworkRunning: "framework.running",
    FrameworkStopped: "framework.stopped",
    FrameworkDisposed: "framework.disposed",
    FrameworkError: "framework.error"
};
var FrameworkManager = /** @class */ (function () {
    function FrameworkManager(frameworkRoot, container) {
        this.frameworkRoot = frameworkRoot;
        this.registry = new FrameworkRegistry_js_1.FrameworkRegistry();
        this.lifecycle = new FrameworkLifecycle_js_1.FrameworkLifecycleManager();
        this.validator = new FrameworkValidator_js_1.FrameworkValidator();
        this.dependencyResolver = new FrameworkDependency_js_1.FrameworkDependencyResolver();
        this.loadedFrameworks = new Map();
        this.loader = new FrameworkLoader_js_1.FrameworkLoader(frameworkRoot);
        this.container = container;
        var packageManager = PackageManager_js_1.PackageManager.getInstance();
        this.installer = new FrameworkInstaller_js_1.FrameworkInstaller(packageManager);
    }
    FrameworkManager.getInstance = function (frameworkRoot, container) {
        if (!FrameworkManager.instance) {
            FrameworkManager.instance = new FrameworkManager(frameworkRoot !== null && frameworkRoot !== void 0 ? frameworkRoot : node_path_1.default.join(process.cwd(), "frameworks"), container !== null && container !== void 0 ? container : new Container_js_1.Container());
        }
        return FrameworkManager.instance;
    };
    FrameworkManager.reset = function () {
        FrameworkManager.instance = new FrameworkManager(node_path_1.default.join(process.cwd(), "frameworks"), new Container_js_1.Container());
    };
    FrameworkManager.prototype.discover = function () {
        if (!node_fs_1.default.existsSync(this.frameworkRoot)) {
            return [];
        }
        var frameworks = [];
        var entries = node_fs_1.default.readdirSync(this.frameworkRoot, { withFileTypes: true });
        for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
            var entry = entries_1[_i];
            if (entry.isDirectory() && !entry.name.startsWith(".")) {
                var frameworkPath = node_path_1.default.join(this.frameworkRoot, entry.name);
                var framework = this.loader.load(frameworkPath);
                if (framework) {
                    frameworks.push(framework);
                }
            }
        }
        return frameworks;
    };
    FrameworkManager.prototype.load = function (frameworkId) {
        return __awaiter(this, void 0, void 0, function () {
            var frameworkPath, framework;
            return __generator(this, function (_a) {
                EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkLoaded, { id: frameworkId }, "FrameworkManager");
                frameworkPath = node_path_1.default.join(this.frameworkRoot, frameworkId);
                framework = this.loader.load(frameworkPath);
                if (!framework) {
                    EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkError, { id: frameworkId, error: "Failed to load framework" }, "FrameworkManager");
                    return [2 /*return*/, false];
                }
                this.registry.register(framework);
                this.lifecycle.transition(frameworkId, "created", "loaded");
                framework.state = "loaded";
                EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkCreated, { framework: framework }, "FrameworkManager");
                return [2 /*return*/, true];
            });
        });
    };
    FrameworkManager.prototype.validate = function (frameworkId) {
        return __awaiter(this, void 0, void 0, function () {
            var framework, validation;
            return __generator(this, function (_a) {
                framework = this.registry.get(frameworkId);
                if (!framework) {
                    return [2 /*return*/, false];
                }
                validation = this.validator.validateFramework(framework);
                if (!validation.valid) {
                    EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkError, { id: frameworkId, error: validation.errors.join(", ") }, "FrameworkManager");
                    return [2 /*return*/, false];
                }
                this.lifecycle.transition(frameworkId, "loaded", "validated");
                framework.state = "validated";
                EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkValidated, { id: frameworkId }, "FrameworkManager");
                return [2 /*return*/, true];
            });
        });
    };
    FrameworkManager.prototype.install = function (frameworkId, projectRoot) {
        return __awaiter(this, void 0, void 0, function () {
            var success, framework;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.installer.install(frameworkId, projectRoot)];
                    case 1:
                        success = _a.sent();
                        if (success) {
                            framework = this.registry.get(frameworkId);
                            if (framework) {
                                this.lifecycle.transition(frameworkId, "validated", "installed");
                                framework.state = "installed";
                                framework.installedAt = Date.now();
                            }
                            EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkInstalled, { id: frameworkId }, "FrameworkManager");
                        }
                        return [2 /*return*/, success];
                }
            });
        });
    };
    FrameworkManager.prototype.initialize = function (frameworkId) {
        return __awaiter(this, void 0, void 0, function () {
            var framework, api, context, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        framework = this.registry.get(frameworkId);
                        if (!framework || !framework.enabled) {
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.loader.loadAPI(framework)];
                    case 1:
                        api = _a.sent();
                        if (!api) {
                            EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkError, { id: frameworkId, error: "Failed to load framework API" }, "FrameworkManager");
                            return [2 /*return*/, false];
                        }
                        context = this.createContext(framework);
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, api.initialize(context)];
                    case 3:
                        _a.sent();
                        this.loadedFrameworks.set(frameworkId, api);
                        this.lifecycle.transition(frameworkId, "installed", "initialized");
                        framework.state = "initialized";
                        EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkInitialized, { id: frameworkId }, "FrameworkManager");
                        return [2 /*return*/, true];
                    case 4:
                        error_1 = _a.sent();
                        EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkError, { id: frameworkId, error: error_1.message }, "FrameworkManager");
                        return [2 /*return*/, false];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    FrameworkManager.prototype.start = function (frameworkId) {
        return __awaiter(this, void 0, void 0, function () {
            var framework, api, context, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        framework = this.registry.get(frameworkId);
                        api = this.loadedFrameworks.get(frameworkId);
                        if (!framework || !api) {
                            return [2 /*return*/, false];
                        }
                        context = this.createContext(framework);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, api.start(context)];
                    case 2:
                        _a.sent();
                        this.lifecycle.transition(frameworkId, "initialized", "running");
                        framework.state = "running";
                        EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkRunning, { id: frameworkId }, "FrameworkManager");
                        return [2 /*return*/, true];
                    case 3:
                        error_2 = _a.sent();
                        EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkError, { id: frameworkId, error: error_2.message }, "FrameworkManager");
                        return [2 /*return*/, false];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    FrameworkManager.prototype.stop = function (frameworkId) {
        return __awaiter(this, void 0, void 0, function () {
            var framework, api, context, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        framework = this.registry.get(frameworkId);
                        api = this.loadedFrameworks.get(frameworkId);
                        if (!framework || !api) {
                            return [2 /*return*/, false];
                        }
                        context = this.createContext(framework);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, api.stop(context)];
                    case 2:
                        _a.sent();
                        this.lifecycle.transition(frameworkId, "running", "stopped");
                        framework.state = "stopped";
                        EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkStopped, { id: frameworkId }, "FrameworkManager");
                        return [2 /*return*/, true];
                    case 3:
                        error_3 = _a.sent();
                        EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkError, { id: frameworkId, error: error_3.message }, "FrameworkManager");
                        return [2 /*return*/, false];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    FrameworkManager.prototype.dispose = function (frameworkId) {
        return __awaiter(this, void 0, void 0, function () {
            var api, error_4, framework;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        api = this.loadedFrameworks.get(frameworkId);
                        if (!api) return [3 /*break*/, 5];
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, api.dispose()];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        error_4 = _a.sent();
                        console.error("Error disposing framework ".concat(frameworkId, ": ").concat(error_4.message));
                        return [3 /*break*/, 4];
                    case 4:
                        this.loadedFrameworks.delete(frameworkId);
                        _a.label = 5;
                    case 5:
                        framework = this.registry.get(frameworkId);
                        if (framework) {
                            this.lifecycle.transition(frameworkId, "stopped", "disposed");
                            framework.state = "disposed";
                        }
                        EventManager_js_1.EventManager.getInstance().emit(exports.FrameworkEvents.FrameworkDisposed, { id: frameworkId }, "FrameworkManager");
                        return [2 /*return*/, true];
                }
            });
        });
    };
    FrameworkManager.prototype.enable = function (frameworkId) {
        return this.registry.enable(frameworkId);
    };
    FrameworkManager.prototype.disable = function (frameworkId) {
        return this.registry.disable(frameworkId);
    };
    FrameworkManager.prototype.list = function () {
        return this.registry.getAll();
    };
    FrameworkManager.prototype.info = function (frameworkId) {
        return this.registry.get(frameworkId);
    };
    FrameworkManager.prototype.uninstall = function (frameworkId, projectRoot) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.stop(frameworkId)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.dispose(frameworkId)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.installer.uninstall(frameworkId, projectRoot)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, true];
                }
            });
        });
    };
    FrameworkManager.prototype.createContext = function (framework) {
        var workspaceManager = this.container.resolve("WorkspaceManager");
        var runtimeManager = this.container.resolve("RuntimeManager");
        var configurationManager = ConfigurationManager_js_1.ConfigurationManager.getInstance();
        var eventManager = EventManager_js_1.EventManager.getInstance();
        var packageManager = PackageManager_js_1.PackageManager.getInstance();
        var pluginManager = PluginManager_js_1.PluginManager.getInstance();
        return FrameworkContext_js_1.FrameworkContextFactory.create(runtimeManager, workspaceManager, this.container, configurationManager, eventManager, packageManager, pluginManager, framework);
    };
    return FrameworkManager;
}());
exports.FrameworkManager = FrameworkManager;
