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
exports.TemplateManager = exports.TemplateEvents = void 0;
var node_path_1 = require("node:path");
var TemplateRegistry_js_1 = require("./TemplateRegistry.js");
var TemplateLoader_js_1 = require("./TemplateLoader.js");
var TemplateInstaller_js_1 = require("./TemplateInstaller.js");
var TemplateLifecycle_js_1 = require("./TemplateLifecycle.js");
var TemplateValidator_js_1 = require("./TemplateValidator.js");
var TemplateDependency_js_1 = require("./TemplateDependency.js");
var TemplateContext_js_1 = require("./TemplateContext.js");
var TemplateBuilder_js_1 = require("./TemplateBuilder.js");
var TemplateEngine_js_1 = require("./TemplateEngine.js");
var BuiltInTemplates_js_1 = require("./BuiltInTemplates.js");
var EventManager_js_1 = require("../events/EventManager.js");
var PackageManager_js_1 = require("../package/PackageManager.js");
var ConfigurationManager_js_1 = require("../config/ConfigurationManager.js");
var Container_js_1 = require("../container/Container.js");
var PluginManager_js_1 = require("../plugin/PluginManager.js");
var FrameworkManager_js_1 = require("../framework/FrameworkManager.js");
var ProjectManager_js_1 = require("../project/ProjectManager.js");
exports.TemplateEvents = {
    TemplateCreated: "template.created",
    TemplateLoaded: "template.loaded",
    TemplateInstalled: "template.installed",
    TemplateEnabled: "template.enabled",
    TemplateDisabled: "template.disabled",
    TemplateGenerating: "template.generating",
    TemplateGenerated: "template.generated",
    TemplateRemoved: "template.removed",
    TemplateError: "template.error"
};
var TemplateManager = /** @class */ (function () {
    function TemplateManager(templateRoot, container) {
        this.templateRoot = templateRoot;
        this.registry = new TemplateRegistry_js_1.TemplateRegistry();
        this.lifecycle = new TemplateLifecycle_js_1.TemplateLifecycleManager();
        this.validator = new TemplateValidator_js_1.TemplateValidator();
        this.dependencyResolver = new TemplateDependency_js_1.TemplateDependencyResolver();
        var roots = [templateRoot, "../templates", "../../templates"];
        this.loader = new TemplateLoader_js_1.TemplateLoader(roots);
        this.container = container;
        var packageManager = PackageManager_js_1.PackageManager.getInstance();
        this.installer = new TemplateInstaller_js_1.TemplateInstaller(packageManager);
        var frameworkManager = FrameworkManager_js_1.FrameworkManager.getInstance();
        var projectManager = ProjectManager_js_1.ProjectManager.getInstance();
        var pluginManager = PluginManager_js_1.PluginManager.getInstance();
        var configurationManager = ConfigurationManager_js_1.ConfigurationManager.getInstance();
        var eventBus = EventManager_js_1.EventManager.getInstance();
        this.builder = new TemplateBuilder_js_1.TemplateBuilder(frameworkManager, projectManager, container.resolve("RuntimeManager"), packageManager, pluginManager, configurationManager, container.resolve("WorkspaceManager"), container, eventBus);
    }
    TemplateManager.getInstance = function (templateRoot, container) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!!TemplateManager.instance) return [3 /*break*/, 2];
                        TemplateManager.instance = new TemplateManager(templateRoot !== null && templateRoot !== void 0 ? templateRoot : node_path_1.default.join(process.cwd(), "templates"), container !== null && container !== void 0 ? container : new Container_js_1.Container());
                        return [4 /*yield*/, TemplateManager.instance.initialize()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/, TemplateManager.instance];
                }
            });
        });
    };
    TemplateManager.reset = function () {
        TemplateManager.instance = new TemplateManager(node_path_1.default.join(process.cwd(), "templates"), new Container_js_1.Container());
    };
    TemplateManager.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            var registry, _i, BuiltInTemplates_1, template, _a, _b, template, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0: return [4 /*yield*/, this.loader.loadAll()];
                    case 1:
                        registry = _d.sent();
                        for (_i = 0, BuiltInTemplates_1 = BuiltInTemplates_js_1.BuiltInTemplates; _i < BuiltInTemplates_1.length; _i++) {
                            template = BuiltInTemplates_1[_i];
                            registry.register(template);
                        }
                        for (_a = 0, _b = registry.list(); _a < _b.length; _a++) {
                            template = _b[_a];
                            this.registry.register(template);
                        }
                        _c = this;
                        return [4 /*yield*/, TemplateEngine_js_1.TemplateEngine.create([this.templateRoot])];
                    case 2:
                        _c.engine = _d.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    TemplateManager.prototype.create = function (name, type, outputPath) {
        EventManager_js_1.EventManager.getInstance().emit(exports.TemplateEvents.TemplateCreated, { name: name, type: type }, "TemplateManager");
        return true;
    };
    TemplateManager.prototype.install = function (templateId) {
        return __awaiter(this, void 0, void 0, function () {
            var template, success;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        template = this.registry.get(templateId);
                        if (!template) {
                            EventManager_js_1.EventManager.getInstance().emit(exports.TemplateEvents.TemplateError, { id: templateId, error: "Template not found" }, "TemplateManager");
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.installer.install(templateId)];
                    case 1:
                        success = _a.sent();
                        if (success) {
                            this.lifecycle.transition(templateId, "validated", "installed");
                            EventManager_js_1.EventManager.getInstance().emit(exports.TemplateEvents.TemplateInstalled, { id: templateId }, "TemplateManager");
                        }
                        return [2 /*return*/, success];
                }
            });
        });
    };
    TemplateManager.prototype.uninstall = function (templateId) {
        return __awaiter(this, void 0, void 0, function () {
            var success;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.installer.uninstall(templateId)];
                    case 1:
                        success = _a.sent();
                        if (success) {
                            EventManager_js_1.EventManager.getInstance().emit(exports.TemplateEvents.TemplateRemoved, { id: templateId }, "TemplateManager");
                        }
                        return [2 /*return*/, success];
                }
            });
        });
    };
    TemplateManager.prototype.enable = function (templateId) {
        var template = this.registry.get(templateId);
        if (!template) {
            return false;
        }
        this.lifecycle.transition(templateId, "installed", "enabled");
        EventManager_js_1.EventManager.getInstance().emit(exports.TemplateEvents.TemplateEnabled, { id: templateId }, "TemplateManager");
        return true;
    };
    TemplateManager.prototype.disable = function (templateId) {
        var template = this.registry.get(templateId);
        if (!template) {
            return false;
        }
        this.lifecycle.transition(templateId, "enabled", "disabled");
        EventManager_js_1.EventManager.getInstance().emit(exports.TemplateEvents.TemplateDisabled, { id: templateId }, "TemplateManager");
        return true;
    };
    TemplateManager.prototype.generate = function (templateId, projectName, outputPath) {
        return __awaiter(this, void 0, void 0, function () {
            var template, success;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        template = this.registry.get(templateId);
                        if (!template) {
                            EventManager_js_1.EventManager.getInstance().emit(exports.TemplateEvents.TemplateError, { id: templateId, error: "Template not found" }, "TemplateManager");
                            return [2 /*return*/, false];
                        }
                        this.lifecycle.transition(templateId, "enabled", "generating");
                        EventManager_js_1.EventManager.getInstance().emit(exports.TemplateEvents.TemplateGenerating, { id: templateId, projectName: projectName }, "TemplateManager");
                        return [4 /*yield*/, this.builder.generate(template, projectName, outputPath)];
                    case 1:
                        success = _a.sent();
                        if (success) {
                            this.lifecycle.transition(templateId, "generating", "generated");
                            EventManager_js_1.EventManager.getInstance().emit(exports.TemplateEvents.TemplateGenerated, { id: templateId, projectName: projectName, outputPath: outputPath }, "TemplateManager");
                        }
                        return [2 /*return*/, success];
                }
            });
        });
    };
    TemplateManager.prototype.validate = function (templateId) {
        return __awaiter(this, void 0, void 0, function () {
            var template, validation;
            return __generator(this, function (_a) {
                template = this.registry.get(templateId);
                if (!template) {
                    return [2 /*return*/, false];
                }
                validation = this.validator.validateTemplate(template);
                return [2 /*return*/, validation.valid];
            });
        });
    };
    TemplateManager.prototype.list = function () {
        return this.registry.list();
    };
    TemplateManager.prototype.find = function (templateId) {
        return this.registry.get(templateId);
    };
    TemplateManager.prototype.info = function (templateId) {
        return this.registry.get(templateId);
    };
    TemplateManager.prototype.createContext = function (template) {
        var workspaceManager = this.container.resolve("WorkspaceManager");
        var runtimeManager = this.container.resolve("RuntimeManager");
        var configurationManager = ConfigurationManager_js_1.ConfigurationManager.getInstance();
        var eventBus = EventManager_js_1.EventManager.getInstance();
        var packageManager = PackageManager_js_1.PackageManager.getInstance();
        var pluginManager = PluginManager_js_1.PluginManager.getInstance();
        var frameworkManager = FrameworkManager_js_1.FrameworkManager.getInstance();
        var projectManager = ProjectManager_js_1.ProjectManager.getInstance();
        return TemplateContext_js_1.TemplateContextFactory.create(runtimeManager, workspaceManager, projectManager, frameworkManager, pluginManager, packageManager, configurationManager, this.container, eventBus, template);
    };
    return TemplateManager;
}());
exports.TemplateManager = TemplateManager;
