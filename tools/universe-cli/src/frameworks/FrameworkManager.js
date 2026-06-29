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
exports.FrameworkManager = void 0;
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var FrameworkRegistry_js_1 = require("./FrameworkRegistry.js");
var FrameworkInstaller_js_1 = require("./FrameworkInstaller.js");
var FrameworkLoader_js_1 = require("./FrameworkLoader.js");
var ModuleManager_js_1 = require("../modules/ModuleManager.js");
var Lifecycle_js_1 = require("../lifecycle/Lifecycle.js");
var FrameworkConfig_js_1 = require("./FrameworkConfig.js");
var FrameworkDependencyResolver_js_1 = require("./FrameworkDependencyResolver.js");
var FrameworkValidator_js_1 = require("./FrameworkValidator.js");
var __dirname = node_path_1.default.dirname((0, node_url_1.fileURLToPath)(import.meta.url));
var repoRoot = node_path_1.default.resolve(__dirname, "../../../..");
var FrameworkManager = /** @class */ (function (_super) {
    __extends(FrameworkManager, _super);
    function FrameworkManager(moduleRegistry) {
        var _this = _super.call(this) || this;
        _this.moduleRegistry = moduleRegistry;
        _this.registry = new FrameworkRegistry_js_1.FrameworkRegistry();
        _this.state = "created";
        _this.loadedFrameworks = new Map();
        _this.installer = new FrameworkInstaller_js_1.FrameworkInstaller(_this.registry, _this.moduleRegistry);
        _this.configManager = new FrameworkConfig_js_1.FrameworkConfigManager();
        _this.dependencyResolver = new FrameworkDependencyResolver_js_1.FrameworkDependencyResolver(_this.registry, _this.moduleRegistry);
        _this.validator = new FrameworkValidator_js_1.FrameworkValidator(_this.registry, _this.moduleRegistry);
        return _this;
    }
    FrameworkManager.create = function () {
        return __awaiter(this, void 0, void 0, function () {
            var moduleManager, manager, loader, externalRegistry, _i, _a, framework, builtInFrameworks;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, ModuleManager_js_1.ModuleManager.create()];
                    case 1:
                        moduleManager = _b.sent();
                        manager = new FrameworkManager(moduleManager.registry);
                        loader = new FrameworkLoader_js_1.FrameworkLoader([
                            node_path_1.default.join(repoRoot, "frameworks"),
                            node_path_1.default.join(repoRoot, "plugins", "frameworks")
                        ]);
                        return [4 /*yield*/, loader.loadAll()];
                    case 2:
                        externalRegistry = _b.sent();
                        for (_i = 0, _a = externalRegistry.list(); _i < _a.length; _i++) {
                            framework = _a[_i];
                            manager.registry.register(framework);
                        }
                        return [4 /*yield*/, manager.loadBuiltInFrameworks()];
                    case 3:
                        builtInFrameworks = _b.sent();
                        builtInFrameworks.forEach(function (framework) {
                            if (!manager.registry.has(framework.id)) {
                                manager.registry.register(framework);
                            }
                        });
                        return [2 /*return*/, manager];
                }
            });
        });
    };
    FrameworkManager.prototype.loadBuiltInFrameworks = function () {
        return __awaiter(this, void 0, void 0, function () {
            var BuiltInFrameworks;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("./builtin/BuiltInFrameworks.js"); })];
                    case 1:
                        BuiltInFrameworks = (_a.sent()).BuiltInFrameworks;
                        return [2 /*return*/, BuiltInFrameworks];
                }
            });
        });
    };
    FrameworkManager.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.setState("initializing");
                this.loadedFrameworks.clear();
                this.configManager.clear();
                this.setState("created");
                return [2 /*return*/];
            });
        });
    };
    FrameworkManager.prototype.load = function () {
        return __awaiter(this, void 0, void 0, function () {
            var frameworks;
            var _this = this;
            return __generator(this, function (_a) {
                this.setState("loading");
                frameworks = this.registry.list();
                frameworks.forEach(function (framework) {
                    _this.loadedFrameworks.set(framework.id, framework);
                    _this.emit("frameworkLoaded", framework);
                });
                this.setState("loaded");
                return [2 /*return*/];
            });
        });
    };
    FrameworkManager.prototype.start = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.setState("starting");
                this.setState("running");
                return [2 /*return*/];
            });
        });
    };
    FrameworkManager.prototype.stop = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.setState("stopping");
                this.setState("stopped");
                return [2 /*return*/];
            });
        });
    };
    FrameworkManager.prototype.restart = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.setState("restarting");
                        return [4 /*yield*/, this.stop()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.start()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    FrameworkManager.prototype.destroy = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.setState("destroyed");
                this.loadedFrameworks.clear();
                return [2 /*return*/];
            });
        });
    };
    FrameworkManager.prototype.status = function () {
        return {
            state: this.state,
            lastError: undefined
        };
    };
    FrameworkManager.prototype.list = function () {
        return this.registry.list();
    };
    FrameworkManager.prototype.install = function (frameworkId, projectRoot) {
        this.installer.install(frameworkId, projectRoot);
        this.emit("frameworkInstalled", frameworkId, projectRoot);
    };
    FrameworkManager.prototype.remove = function (frameworkId, projectRoot) {
        this.installer.uninstall(frameworkId, projectRoot);
        this.emit("frameworkRemoved", frameworkId, projectRoot);
    };
    FrameworkManager.prototype.validate = function (frameworkId, projectRoot) {
        var framework = this.registry.find(frameworkId);
        if (!framework) {
            return false;
        }
        var valid = framework.validate(projectRoot);
        this.emit("frameworkValidated", frameworkId, valid);
        return valid;
    };
    FrameworkManager.prototype.validateDetailed = function (frameworkId, projectRoot) {
        return this.validator.validate(frameworkId, projectRoot);
    };
    FrameworkManager.prototype.validateAll = function (projectRoot) {
        return this.validator.validateAll(projectRoot);
    };
    FrameworkManager.prototype.resolveDependencies = function (frameworkId) {
        return this.dependencyResolver.resolve(frameworkId);
    };
    FrameworkManager.prototype.resolveAllDependencies = function (frameworkIds) {
        return this.dependencyResolver.resolveAll(frameworkIds);
    };
    FrameworkManager.prototype.buildDependencyGraph = function (frameworkId) {
        return this.dependencyResolver.buildDependencyGraph(frameworkId);
    };
    FrameworkManager.prototype.validateDependencies = function (frameworkId) {
        return this.dependencyResolver.validateDependencies(frameworkId);
    };
    FrameworkManager.prototype.getConfig = function (frameworkId) {
        return this.configManager.getConfig(frameworkId);
    };
    FrameworkManager.prototype.setConfig = function (config) {
        this.configManager.setConfig(config);
    };
    FrameworkManager.prototype.enableFramework = function (frameworkId) {
        this.configManager.enableFramework(frameworkId);
    };
    FrameworkManager.prototype.disableFramework = function (frameworkId) {
        this.configManager.disableFramework(frameworkId);
    };
    FrameworkManager.prototype.isFrameworkEnabled = function (frameworkId) {
        return this.configManager.isFrameworkEnabled(frameworkId);
    };
    FrameworkManager.prototype.setModuleOverride = function (frameworkId, moduleId, enabled) {
        this.configManager.setModuleOverride(frameworkId, moduleId, enabled);
    };
    FrameworkManager.prototype.isModuleEnabled = function (frameworkId, moduleId) {
        return this.configManager.isModuleEnabled(frameworkId, moduleId);
    };
    FrameworkManager.prototype.setSetting = function (frameworkId, key, value) {
        this.configManager.setSetting(frameworkId, key, value);
    };
    FrameworkManager.prototype.getSetting = function (frameworkId, key) {
        return this.configManager.getSetting(frameworkId, key);
    };
    FrameworkManager.prototype.info = function (frameworkId) {
        return this.registry.find(frameworkId);
    };
    FrameworkManager.prototype.getLoadedFrameworks = function () {
        return Array.from(this.loadedFrameworks.values());
    };
    FrameworkManager.prototype.isLoaded = function (frameworkId) {
        return this.loadedFrameworks.has(frameworkId);
    };
    return FrameworkManager;
}(Lifecycle_js_1.BaseLifecycle));
exports.FrameworkManager = FrameworkManager;
