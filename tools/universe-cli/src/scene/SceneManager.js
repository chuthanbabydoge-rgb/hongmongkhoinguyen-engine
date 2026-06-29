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
exports.SceneManager = exports.SceneEvents = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var SceneRegistry_js_1 = require("./SceneRegistry.js");
var SceneLoader_js_1 = require("./SceneLoader.js");
var SceneSaver_js_1 = require("./SceneSaver.js");
var SceneSerializer_js_1 = require("./SceneSerializer.js");
var SceneBuilder_js_1 = require("./SceneBuilder.js");
var SceneFactory_js_1 = require("./SceneFactory.js");
var SceneLifecycle_js_1 = require("./SceneLifecycle.js");
var SceneValidator_js_1 = require("./SceneValidator.js");
var SceneDependency_js_1 = require("./SceneDependency.js");
var SceneContext_js_1 = require("./SceneContext.js");
var SceneGraph_js_1 = require("./SceneGraph.js");
var SceneHierarchy_js_1 = require("./SceneHierarchy.js");
var ScenePrefab_js_1 = require("./ScenePrefab.js");
var SceneAPI_js_1 = require("./SceneAPI.js");
var EventManager_js_1 = require("../events/EventManager.js");
var PackageManager_js_1 = require("../package/PackageManager.js");
var ConfigurationManager_js_1 = require("../config/ConfigurationManager.js");
var Container_js_1 = require("../container/Container.js");
var PluginManager_js_1 = require("../plugin/PluginManager.js");
var FrameworkManager_js_1 = require("../framework/FrameworkManager.js");
var ProjectManager_js_1 = require("../project/ProjectManager.js");
var AssetManager_js_1 = require("../asset/AssetManager.js");
exports.SceneEvents = {
    SceneCreated: "scene.created",
    SceneLoaded: "scene.loaded",
    SceneSaved: "scene.saved",
    SceneClosed: "scene.closed",
    SceneDeleted: "scene.deleted",
    SceneValidated: "scene.validated",
    NodeCreated: "scene.node.created",
    NodeRemoved: "scene.node.removed",
    ComponentAdded: "scene.component.added",
    ComponentRemoved: "scene.component.removed"
};
var SceneManager = /** @class */ (function (_super) {
    __extends(SceneManager, _super);
    function SceneManager(sceneRoot, container) {
        var _this = _super.call(this) || this;
        _this.sceneRoot = sceneRoot;
        _this.registry = new SceneRegistry_js_1.SceneRegistry();
        _this.serializer = new SceneSerializer_js_1.SceneSerializer();
        _this.builder = new SceneBuilder_js_1.SceneBuilder();
        _this.lifecycle = new SceneLifecycle_js_1.SceneLifecycleManager();
        _this.validator = new SceneValidator_js_1.SceneValidator();
        _this.dependencyResolver = new SceneDependency_js_1.SceneDependencyResolver();
        _this.prefabManager = new ScenePrefab_js_1.ScenePrefabManager();
        _this.loader = new SceneLoader_js_1.SceneLoader(sceneRoot);
        _this.saver = new SceneSaver_js_1.SceneSaver(sceneRoot);
        _this.container = container;
        return _this;
    }
    SceneManager.getInstance = function (sceneRoot, container) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!!SceneManager.instance) return [3 /*break*/, 2];
                        SceneManager.instance = new SceneManager(sceneRoot !== null && sceneRoot !== void 0 ? sceneRoot : node_path_1.default.join(process.cwd(), "Scenes"), container !== null && container !== void 0 ? container : new Container_js_1.Container());
                        return [4 /*yield*/, SceneManager.instance.initialize()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/, SceneManager.instance];
                }
            });
        });
    };
    SceneManager.reset = function () {
        SceneManager.instance = new SceneManager(node_path_1.default.join(process.cwd(), "Scenes"), new Container_js_1.Container());
    };
    SceneManager.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            var sceneDirs, _i, sceneDirs_1, dir, manifestPath, data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        sceneDirs = this.findSceneDirectories();
                        _i = 0, sceneDirs_1 = sceneDirs;
                        _a.label = 1;
                    case 1:
                        if (!(_i < sceneDirs_1.length)) return [3 /*break*/, 4];
                        dir = sceneDirs_1[_i];
                        manifestPath = node_path_1.default.join(dir, "hmk-scene.json");
                        if (!node_fs_1.default.existsSync(manifestPath)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.loader.load(node_path_1.default.basename(dir))];
                    case 2:
                        data = _a.sent();
                        if (data) {
                            // Scene would be loaded and registered here
                        }
                        _a.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    SceneManager.prototype.findSceneDirectories = function () {
        var dirs = [];
        if (!node_fs_1.default.existsSync(this.sceneRoot)) {
            return dirs;
        }
        var entries = node_fs_1.default.readdirSync(this.sceneRoot, { withFileTypes: true });
        for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
            var entry = entries_1[_i];
            if (entry.isDirectory()) {
                dirs.push(node_path_1.default.join(this.sceneRoot, entry.name));
            }
        }
        return dirs;
    };
    SceneManager.prototype.create = function (name) {
        return __awaiter(this, void 0, void 0, function () {
            var scene;
            return __generator(this, function (_a) {
                scene = SceneFactory_js_1.SceneFactory.createEmpty(name);
                this.registry.register(scene);
                this.lifecycle.setState("Created");
                EventManager_js_1.EventManager.getInstance().emit(exports.SceneEvents.SceneCreated, { sceneId: scene.id }, "SceneManager");
                return [2 /*return*/, scene];
            });
        });
    };
    SceneManager.prototype.open = function (sceneId) {
        return __awaiter(this, void 0, void 0, function () {
            var scene;
            return __generator(this, function (_a) {
                scene = this.registry.find(sceneId);
                if (scene) {
                    this.lifecycle.transition("Opened");
                    EventManager_js_1.EventManager.getInstance().emit(exports.SceneEvents.SceneLoaded, { sceneId: sceneId }, "SceneManager");
                    return [2 /*return*/, scene];
                }
                return [2 /*return*/, null];
            });
        });
    };
    SceneManager.prototype.save = function (sceneId) {
        return __awaiter(this, void 0, void 0, function () {
            var scene;
            return __generator(this, function (_a) {
                scene = this.registry.find(sceneId);
                if (scene) {
                    this.lifecycle.transition("Saved");
                    EventManager_js_1.EventManager.getInstance().emit(exports.SceneEvents.SceneSaved, { sceneId: sceneId }, "SceneManager");
                    return [2 /*return*/, true];
                }
                return [2 /*return*/, false];
            });
        });
    };
    SceneManager.prototype.close = function (sceneId) {
        return __awaiter(this, void 0, void 0, function () {
            var scene;
            return __generator(this, function (_a) {
                scene = this.registry.find(sceneId);
                if (scene) {
                    this.lifecycle.transition("Closed");
                    EventManager_js_1.EventManager.getInstance().emit(exports.SceneEvents.SceneClosed, { sceneId: sceneId }, "SceneManager");
                    return [2 /*return*/, true];
                }
                return [2 /*return*/, false];
            });
        });
    };
    SceneManager.prototype.list = function () {
        return this.registry.list();
    };
    SceneManager.prototype.info = function (sceneId) {
        return this.registry.find(sceneId);
    };
    SceneManager.prototype.validate = function (sceneId) {
        return __awaiter(this, void 0, void 0, function () {
            var scene, validation;
            return __generator(this, function (_a) {
                scene = this.registry.find(sceneId);
                if (scene) {
                    validation = this.validator.validateScene(scene);
                    if (validation.valid) {
                        this.lifecycle.transition("Validated");
                        EventManager_js_1.EventManager.getInstance().emit(exports.SceneEvents.SceneValidated, { sceneId: sceneId }, "SceneManager");
                    }
                    return [2 /*return*/, validation.valid];
                }
                return [2 /*return*/, false];
            });
        });
    };
    SceneManager.prototype.build = function (sceneId) {
        return __awaiter(this, void 0, void 0, function () {
            var scene;
            return __generator(this, function (_a) {
                scene = this.registry.find(sceneId);
                if (scene) {
                    return [2 /*return*/, true];
                }
                return [2 /*return*/, false];
            });
        });
    };
    SceneManager.prototype.clone = function (sceneId) {
        return __awaiter(this, void 0, void 0, function () {
            var scene, cloned;
            return __generator(this, function (_a) {
                scene = this.registry.find(sceneId);
                if (scene) {
                    cloned = this.builder.cloneScene(scene);
                    this.registry.register(cloned);
                    EventManager_js_1.EventManager.getInstance().emit(exports.SceneEvents.SceneCreated, { sceneId: cloned.id }, "SceneManager");
                    return [2 /*return*/, cloned];
                }
                return [2 /*return*/, null];
            });
        });
    };
    SceneManager.prototype.remove = function (sceneId) {
        var scene = this.registry.find(sceneId);
        if (scene) {
            this.registry.unregister(sceneId);
            EventManager_js_1.EventManager.getInstance().emit(exports.SceneEvents.SceneDeleted, { sceneId: sceneId }, "SceneManager");
            return true;
        }
        return false;
    };
    SceneManager.prototype.getGraph = function (scene) {
        return new SceneGraph_js_1.SceneGraph(scene.rootNode);
    };
    SceneManager.prototype.getHierarchy = function (scene) {
        return new SceneHierarchy_js_1.SceneHierarchy(scene.rootNode);
    };
    SceneManager.prototype.createContext = function (scene) {
        return __awaiter(this, void 0, void 0, function () {
            var workspaceManager, runtimeManager, configurationManager, eventBus, packageManager, pluginManager, frameworkManager, projectManager, assetManager;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        workspaceManager = this.container.resolve("WorkspaceManager");
                        runtimeManager = this.container.resolve("RuntimeManager");
                        configurationManager = ConfigurationManager_js_1.ConfigurationManager.getInstance();
                        eventBus = EventManager_js_1.EventManager.getInstance();
                        packageManager = PackageManager_js_1.PackageManager.getInstance();
                        pluginManager = PluginManager_js_1.PluginManager.getInstance();
                        frameworkManager = FrameworkManager_js_1.FrameworkManager.getInstance();
                        projectManager = ProjectManager_js_1.ProjectManager.getInstance();
                        return [4 /*yield*/, AssetManager_js_1.AssetManager.getInstance()];
                    case 1:
                        assetManager = _a.sent();
                        return [2 /*return*/, SceneContext_js_1.SceneContextFactory.create(runtimeManager, workspaceManager, projectManager, frameworkManager, pluginManager, packageManager, configurationManager, this.container, eventBus, assetManager, scene)];
                }
            });
        });
    };
    return SceneManager;
}(SceneAPI_js_1.BaseSceneSDK));
exports.SceneManager = SceneManager;
