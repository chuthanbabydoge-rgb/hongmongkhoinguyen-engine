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
exports.EntityManager = exports.EntityEvents = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var EntityRegistry_js_1 = require("./EntityRegistry.js");
var EntityLoader_js_1 = require("./EntityLoader.js");
var EntitySaver_js_1 = require("./EntitySaver.js");
var EntitySerializer_js_1 = require("./EntitySerializer.js");
var EntityBuilder_js_1 = require("./EntityBuilder.js");
var EntityFactory_js_1 = require("./EntityFactory.js");
var EntityLifecycle_js_1 = require("./EntityLifecycle.js");
var EntityValidator_js_1 = require("./EntityValidator.js");
var EntityDependency_js_1 = require("./EntityDependency.js");
var EntityContext_js_1 = require("./EntityContext.js");
var EntityHierarchy_js_1 = require("./EntityHierarchy.js");
var EntityQuery_js_1 = require("./EntityQuery.js");
var EntityPrefab_js_1 = require("./EntityPrefab.js");
var EntityTag_js_1 = require("./EntityTag.js");
var EntityLayer_js_1 = require("./EntityLayer.js");
var EntityArchetype_js_1 = require("./EntityArchetype.js");
var EntityAPI_js_1 = require("./EntityAPI.js");
var EventManager_js_1 = require("../events/EventManager.js");
var PackageManager_js_1 = require("../package/PackageManager.js");
var ConfigurationManager_js_1 = require("../config/ConfigurationManager.js");
var Container_js_1 = require("../container/Container.js");
var PluginManager_js_1 = require("../plugin/PluginManager.js");
var FrameworkManager_js_1 = require("../framework/FrameworkManager.js");
var ProjectManager_js_1 = require("../project/ProjectManager.js");
var AssetManager_js_1 = require("../asset/AssetManager.js");
var SceneManager_js_1 = require("../scene/SceneManager.js");
var WorldManager_js_1 = require("../world/WorldManager.js");
exports.EntityEvents = {
    EntityCreated: "entity.created",
    EntityLoaded: "entity.loaded",
    EntitySaved: "entity.saved",
    EntityCloned: "entity.cloned",
    EntityRemoved: "entity.removed",
    EntityValidated: "entity.validated",
    EntityActivated: "entity.activated",
    EntityDeactivated: "entity.deactivated",
    EntityDestroyed: "entity.destroyed"
};
var EntityManager = /** @class */ (function (_super) {
    __extends(EntityManager, _super);
    function EntityManager(entityRoot, container) {
        var _this = _super.call(this) || this;
        _this.entityRoot = entityRoot;
        _this.registry = new EntityRegistry_js_1.EntityRegistry();
        _this.serializer = new EntitySerializer_js_1.EntitySerializer();
        _this.builder = new EntityBuilder_js_1.EntityBuilder();
        _this.lifecycle = new EntityLifecycle_js_1.EntityLifecycleManager();
        _this.validator = new EntityValidator_js_1.EntityValidator();
        _this.dependencyResolver = new EntityDependency_js_1.EntityDependencyResolver();
        _this.prefabManager = new EntityPrefab_js_1.EntityPrefabManager();
        _this.tagManager = new EntityTag_js_1.EntityTagManager();
        _this.layerManager = new EntityLayer_js_1.EntityLayerManager();
        _this.archetypeManager = new EntityArchetype_js_1.EntityArchetypeManager();
        _this.loader = new EntityLoader_js_1.EntityLoader(entityRoot);
        _this.saver = new EntitySaver_js_1.EntitySaver(entityRoot);
        _this.container = container;
        return _this;
    }
    EntityManager.getInstance = function (entityRoot, container) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!!EntityManager.instance) return [3 /*break*/, 2];
                        EntityManager.instance = new EntityManager(entityRoot !== null && entityRoot !== void 0 ? entityRoot : node_path_1.default.join(process.cwd(), "Entities"), container !== null && container !== void 0 ? container : new Container_js_1.Container());
                        return [4 /*yield*/, EntityManager.instance.initialize()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/, EntityManager.instance];
                }
            });
        });
    };
    EntityManager.reset = function () {
        EntityManager.instance = new EntityManager(node_path_1.default.join(process.cwd(), "Entities"), new Container_js_1.Container());
    };
    EntityManager.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            var entityDirs, _i, entityDirs_1, dir, manifestPath, data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        entityDirs = this.findEntityDirectories();
                        _i = 0, entityDirs_1 = entityDirs;
                        _a.label = 1;
                    case 1:
                        if (!(_i < entityDirs_1.length)) return [3 /*break*/, 4];
                        dir = entityDirs_1[_i];
                        manifestPath = node_path_1.default.join(dir, "hmk-entity.json");
                        if (!node_fs_1.default.existsSync(manifestPath)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.loader.load(node_path_1.default.basename(dir))];
                    case 2:
                        data = _a.sent();
                        if (data) {
                            // Entity would be loaded and registered here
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
    EntityManager.prototype.findEntityDirectories = function () {
        var dirs = [];
        if (!node_fs_1.default.existsSync(this.entityRoot)) {
            return dirs;
        }
        var entries = node_fs_1.default.readdirSync(this.entityRoot, { withFileTypes: true });
        for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
            var entry = entries_1[_i];
            if (entry.isDirectory()) {
                dirs.push(node_path_1.default.join(this.entityRoot, entry.name));
            }
        }
        return dirs;
    };
    EntityManager.prototype.create = function (name, displayName) {
        return __awaiter(this, void 0, void 0, function () {
            var entity;
            return __generator(this, function (_a) {
                entity = EntityFactory_js_1.EntityFactory.createEmpty(name, displayName);
                this.registry.register(entity);
                this.lifecycle.setState("Created");
                EventManager_js_1.EventManager.getInstance().emit(exports.EntityEvents.EntityCreated, { entityId: entity.id }, "EntityManager");
                return [2 /*return*/, entity];
            });
        });
    };
    EntityManager.prototype.open = function (entityId) {
        return __awaiter(this, void 0, void 0, function () {
            var entity;
            return __generator(this, function (_a) {
                entity = this.registry.find(entityId);
                if (entity) {
                    this.lifecycle.transition("Loaded");
                    EventManager_js_1.EventManager.getInstance().emit(exports.EntityEvents.EntityLoaded, { entityId: entityId }, "EntityManager");
                    return [2 /*return*/, entity];
                }
                return [2 /*return*/, null];
            });
        });
    };
    EntityManager.prototype.save = function (entityId) {
        return __awaiter(this, void 0, void 0, function () {
            var entity;
            return __generator(this, function (_a) {
                entity = this.registry.find(entityId);
                if (entity) {
                    this.lifecycle.transition("Saved");
                    EventManager_js_1.EventManager.getInstance().emit(exports.EntityEvents.EntitySaved, { entityId: entityId }, "EntityManager");
                    return [2 /*return*/, true];
                }
                return [2 /*return*/, false];
            });
        });
    };
    EntityManager.prototype.clone = function (entityId) {
        return __awaiter(this, void 0, void 0, function () {
            var entity, cloned;
            return __generator(this, function (_a) {
                entity = this.registry.find(entityId);
                if (entity) {
                    cloned = this.builder.cloneEntity(entity);
                    this.registry.register(cloned);
                    EventManager_js_1.EventManager.getInstance().emit(exports.EntityEvents.EntityCloned, { entityId: cloned.id }, "EntityManager");
                    return [2 /*return*/, cloned];
                }
                return [2 /*return*/, null];
            });
        });
    };
    EntityManager.prototype.remove = function (entityId) {
        var entity = this.registry.find(entityId);
        if (entity) {
            this.registry.unregister(entityId);
            EventManager_js_1.EventManager.getInstance().emit(exports.EntityEvents.EntityRemoved, { entityId: entityId }, "EntityManager");
            return true;
        }
        return false;
    };
    EntityManager.prototype.list = function () {
        return this.registry.list();
    };
    EntityManager.prototype.info = function (entityId) {
        return this.registry.find(entityId);
    };
    EntityManager.prototype.validate = function (entityId) {
        return __awaiter(this, void 0, void 0, function () {
            var entity, validation;
            return __generator(this, function (_a) {
                entity = this.registry.find(entityId);
                if (entity) {
                    validation = this.validator.validateEntity(entity);
                    if (validation.valid) {
                        this.lifecycle.transition("Validated");
                        EventManager_js_1.EventManager.getInstance().emit(exports.EntityEvents.EntityValidated, { entityId: entityId }, "EntityManager");
                    }
                    return [2 /*return*/, validation.valid];
                }
                return [2 /*return*/, false];
            });
        });
    };
    EntityManager.prototype.getHierarchy = function (entity) {
        return new EntityHierarchy_js_1.EntityHierarchy(entity);
    };
    EntityManager.prototype.getQuery = function () {
        return new EntityQuery_js_1.EntityQuery(this.registry.list());
    };
    EntityManager.prototype.createContext = function (entity) {
        return __awaiter(this, void 0, void 0, function () {
            var workspaceManager, runtimeManager, configurationManager, eventBus, packageManager, pluginManager, frameworkManager, projectManager, assetManager, sceneManager, worldManager;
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
                        return [4 /*yield*/, WorldManager_js_1.WorldManager.getInstance()];
                    case 3:
                        worldManager = _a.sent();
                        return [2 /*return*/, EntityContext_js_1.EntityContextFactory.create(runtimeManager, workspaceManager, projectManager, frameworkManager, pluginManager, packageManager, configurationManager, this.container, eventBus, assetManager, sceneManager, worldManager, entity)];
                }
            });
        });
    };
    return EntityManager;
}(EntityAPI_js_1.BaseEntitySDK));
exports.EntityManager = EntityManager;
