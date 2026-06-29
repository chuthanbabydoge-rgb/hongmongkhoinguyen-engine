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
exports.WorldManager = exports.WorldEvents = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var WorldRegistry_js_1 = require("./WorldRegistry.js");
var WorldLoader_js_1 = require("./WorldLoader.js");
var WorldSaver_js_1 = require("./WorldSaver.js");
var WorldSerializer_js_1 = require("./WorldSerializer.js");
var WorldBuilder_js_1 = require("./WorldBuilder.js");
var WorldFactory_js_1 = require("./WorldFactory.js");
var WorldLifecycle_js_1 = require("./WorldLifecycle.js");
var WorldValidator_js_1 = require("./WorldValidator.js");
var WorldDependency_js_1 = require("./WorldDependency.js");
var WorldContext_js_1 = require("./WorldContext.js");
var WorldHierarchy_js_1 = require("./WorldHierarchy.js");
var WorldStreaming_js_1 = require("./WorldStreaming.js");
var WorldPartition_js_1 = require("./WorldPartition.js");
var WorldLOD_js_1 = require("./WorldLOD.js");
var WorldTerrain_js_1 = require("./WorldTerrain.js");
var WorldWeather_js_1 = require("./WorldWeather.js");
var WorldTime_js_1 = require("./WorldTime.js");
var WorldNavigation_js_1 = require("./WorldNavigation.js");
var WorldSpawn_js_1 = require("./WorldSpawn.js");
var WorldPortal_js_1 = require("./WorldPortal.js");
var WorldAPI_js_1 = require("./WorldAPI.js");
var EventManager_js_1 = require("../events/EventManager.js");
var PackageManager_js_1 = require("../package/PackageManager.js");
var ConfigurationManager_js_1 = require("../config/ConfigurationManager.js");
var Container_js_1 = require("../container/Container.js");
var PluginManager_js_1 = require("../plugin/PluginManager.js");
var FrameworkManager_js_1 = require("../framework/FrameworkManager.js");
var ProjectManager_js_1 = require("../project/ProjectManager.js");
var AssetManager_js_1 = require("../asset/AssetManager.js");
var SceneManager_js_1 = require("../scene/SceneManager.js");
exports.WorldEvents = {
    WorldCreated: "world.created",
    WorldLoaded: "world.loaded",
    WorldSaved: "world.saved",
    WorldClosed: "world.closed",
    WorldDeleted: "world.deleted",
    WorldValidated: "world.validated",
    StreamingStarted: "world.streaming.started",
    StreamingFinished: "world.streaming.finished",
    ChunkLoaded: "world.chunk.loaded",
    ChunkUnloaded: "world.chunk.unloaded",
    WeatherChanged: "world.weather.changed",
    TimeChanged: "world.time.changed"
};
var WorldManager = /** @class */ (function (_super) {
    __extends(WorldManager, _super);
    function WorldManager(worldRoot, container) {
        var _this = _super.call(this) || this;
        _this.worldRoot = worldRoot;
        _this.registry = new WorldRegistry_js_1.WorldRegistry();
        _this.serializer = new WorldSerializer_js_1.WorldSerializer();
        _this.builder = new WorldBuilder_js_1.WorldBuilder();
        _this.lifecycle = new WorldLifecycle_js_1.WorldLifecycleManager();
        _this.validator = new WorldValidator_js_1.WorldValidator();
        _this.dependencyResolver = new WorldDependency_js_1.WorldDependencyResolver();
        _this.lodManager = new WorldLOD_js_1.WorldLODManager();
        _this.weather = new WorldWeather_js_1.WorldWeather();
        _this.time = new WorldTime_js_1.WorldTime();
        _this.spawnManager = new WorldSpawn_js_1.WorldSpawnManager();
        _this.portalManager = new WorldPortal_js_1.WorldPortalManager();
        _this.loader = new WorldLoader_js_1.WorldLoader(worldRoot);
        _this.saver = new WorldSaver_js_1.WorldSaver(worldRoot);
        _this.container = container;
        return _this;
    }
    WorldManager.getInstance = function (worldRoot, container) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!!WorldManager.instance) return [3 /*break*/, 2];
                        WorldManager.instance = new WorldManager(worldRoot !== null && worldRoot !== void 0 ? worldRoot : node_path_1.default.join(process.cwd(), "Worlds"), container !== null && container !== void 0 ? container : new Container_js_1.Container());
                        return [4 /*yield*/, WorldManager.instance.initialize()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/, WorldManager.instance];
                }
            });
        });
    };
    WorldManager.reset = function () {
        WorldManager.instance = new WorldManager(node_path_1.default.join(process.cwd(), "Worlds"), new Container_js_1.Container());
    };
    WorldManager.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            var worldDirs, _i, worldDirs_1, dir, manifestPath, data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        worldDirs = this.findWorldDirectories();
                        _i = 0, worldDirs_1 = worldDirs;
                        _a.label = 1;
                    case 1:
                        if (!(_i < worldDirs_1.length)) return [3 /*break*/, 4];
                        dir = worldDirs_1[_i];
                        manifestPath = node_path_1.default.join(dir, "hmk-world.json");
                        if (!node_fs_1.default.existsSync(manifestPath)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.loader.load(node_path_1.default.basename(dir))];
                    case 2:
                        data = _a.sent();
                        if (data) {
                            // World would be loaded and registered here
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
    WorldManager.prototype.findWorldDirectories = function () {
        var dirs = [];
        if (!node_fs_1.default.existsSync(this.worldRoot)) {
            return dirs;
        }
        var entries = node_fs_1.default.readdirSync(this.worldRoot, { withFileTypes: true });
        for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
            var entry = entries_1[_i];
            if (entry.isDirectory()) {
                dirs.push(node_path_1.default.join(this.worldRoot, entry.name));
            }
        }
        return dirs;
    };
    WorldManager.prototype.create = function (name, displayName) {
        return __awaiter(this, void 0, void 0, function () {
            var world;
            return __generator(this, function (_a) {
                world = WorldFactory_js_1.WorldFactory.createEmpty(name, displayName);
                this.registry.register(world);
                this.lifecycle.setState("Created");
                EventManager_js_1.EventManager.getInstance().emit(exports.WorldEvents.WorldCreated, { worldId: world.id }, "WorldManager");
                return [2 /*return*/, world];
            });
        });
    };
    WorldManager.prototype.open = function (worldId) {
        return __awaiter(this, void 0, void 0, function () {
            var world;
            return __generator(this, function (_a) {
                world = this.registry.find(worldId);
                if (world) {
                    this.lifecycle.transition("Opened");
                    EventManager_js_1.EventManager.getInstance().emit(exports.WorldEvents.WorldLoaded, { worldId: worldId }, "WorldManager");
                    return [2 /*return*/, world];
                }
                return [2 /*return*/, null];
            });
        });
    };
    WorldManager.prototype.save = function (worldId) {
        return __awaiter(this, void 0, void 0, function () {
            var world;
            return __generator(this, function (_a) {
                world = this.registry.find(worldId);
                if (world) {
                    this.lifecycle.transition("Saved");
                    EventManager_js_1.EventManager.getInstance().emit(exports.WorldEvents.WorldSaved, { worldId: worldId }, "WorldManager");
                    return [2 /*return*/, true];
                }
                return [2 /*return*/, false];
            });
        });
    };
    WorldManager.prototype.close = function (worldId) {
        return __awaiter(this, void 0, void 0, function () {
            var world;
            return __generator(this, function (_a) {
                world = this.registry.find(worldId);
                if (world) {
                    this.lifecycle.transition("Closed");
                    EventManager_js_1.EventManager.getInstance().emit(exports.WorldEvents.WorldClosed, { worldId: worldId }, "WorldManager");
                    return [2 /*return*/, true];
                }
                return [2 /*return*/, false];
            });
        });
    };
    WorldManager.prototype.list = function () {
        return this.registry.list();
    };
    WorldManager.prototype.info = function (worldId) {
        return this.registry.find(worldId);
    };
    WorldManager.prototype.validate = function (worldId) {
        return __awaiter(this, void 0, void 0, function () {
            var world, validation;
            return __generator(this, function (_a) {
                world = this.registry.find(worldId);
                if (world) {
                    validation = this.validator.validateWorld(world);
                    if (validation.valid) {
                        this.lifecycle.transition("Validated");
                        EventManager_js_1.EventManager.getInstance().emit(exports.WorldEvents.WorldValidated, { worldId: worldId }, "WorldManager");
                    }
                    return [2 /*return*/, validation.valid];
                }
                return [2 /*return*/, false];
            });
        });
    };
    WorldManager.prototype.build = function (worldId) {
        return __awaiter(this, void 0, void 0, function () {
            var world;
            return __generator(this, function (_a) {
                world = this.registry.find(worldId);
                if (world) {
                    return [2 /*return*/, true];
                }
                return [2 /*return*/, false];
            });
        });
    };
    WorldManager.prototype.clone = function (worldId) {
        return __awaiter(this, void 0, void 0, function () {
            var world, cloned;
            return __generator(this, function (_a) {
                world = this.registry.find(worldId);
                if (world) {
                    cloned = this.builder.cloneWorld(world);
                    this.registry.register(cloned);
                    EventManager_js_1.EventManager.getInstance().emit(exports.WorldEvents.WorldCreated, { worldId: cloned.id }, "WorldManager");
                    return [2 /*return*/, cloned];
                }
                return [2 /*return*/, null];
            });
        });
    };
    WorldManager.prototype.remove = function (worldId) {
        var world = this.registry.find(worldId);
        if (world) {
            this.registry.unregister(worldId);
            EventManager_js_1.EventManager.getInstance().emit(exports.WorldEvents.WorldDeleted, { worldId: worldId }, "WorldManager");
            return true;
        }
        return false;
    };
    WorldManager.prototype.getHierarchy = function (world) {
        return new WorldHierarchy_js_1.WorldHierarchy(world);
    };
    WorldManager.prototype.getStreaming = function (type) {
        return new WorldStreaming_js_1.WorldStreaming(type);
    };
    WorldManager.prototype.getPartition = function (type) {
        return new WorldPartition_js_1.WorldPartition(type);
    };
    WorldManager.prototype.getTerrain = function (type) {
        return new WorldTerrain_js_1.WorldTerrain(type);
    };
    WorldManager.prototype.getNavigation = function (type) {
        return new WorldNavigation_js_1.WorldNavigation(type);
    };
    WorldManager.prototype.createContext = function (world) {
        return __awaiter(this, void 0, void 0, function () {
            var workspaceManager, runtimeManager, configurationManager, eventBus, packageManager, pluginManager, frameworkManager, projectManager, assetManager, sceneManager;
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
                        return [4 /*yield*/, SceneManager_js_1.SceneManager.getInstance()];
                    case 2:
                        sceneManager = _a.sent();
                        return [2 /*return*/, WorldContext_js_1.WorldContextFactory.create(runtimeManager, workspaceManager, projectManager, frameworkManager, pluginManager, packageManager, configurationManager, this.container, eventBus, assetManager, sceneManager, world)];
                }
            });
        });
    };
    return WorldManager;
}(WorldAPI_js_1.BaseWorldSDK));
exports.WorldManager = WorldManager;
