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
exports.AssetManager = exports.AssetEvents = void 0;
var node_path_1 = require("node:path");
var AssetRegistry_js_1 = require("./AssetRegistry.js");
var AssetLoader_js_1 = require("./AssetLoader.js");
var AssetImporter_js_1 = require("./AssetImporter.js");
var AssetExporter_js_1 = require("./AssetExporter.js");
var AssetBuilder_js_1 = require("./AssetBuilder.js");
var AssetCompiler_js_1 = require("./AssetCompiler.js");
var AssetPipeline_js_1 = require("./AssetPipeline.js");
var AssetCache_js_1 = require("./AssetCache.js");
var AssetDatabase_js_1 = require("./AssetDatabase.js");
var AssetBundle_js_1 = require("./AssetBundle.js");
var AssetDependency_js_1 = require("./AssetDependency.js");
var AssetValidator_js_1 = require("./AssetValidator.js");
var AssetContext_js_1 = require("./AssetContext.js");
var AssetWatcher_js_1 = require("./AssetWatcher.js");
var AssetThumbnail_js_1 = require("./AssetThumbnail.js");
var AssetMetadata_js_1 = require("./AssetMetadata.js");
var AssetSerializer_js_1 = require("./AssetSerializer.js");
var AssetResolver_js_1 = require("./AssetResolver.js");
var AssetStorage_js_1 = require("./AssetStorage.js");
var EventManager_js_1 = require("../events/EventManager.js");
var PackageManager_js_1 = require("../package/PackageManager.js");
var ConfigurationManager_js_1 = require("../config/ConfigurationManager.js");
var Container_js_1 = require("../container/Container.js");
var PluginManager_js_1 = require("../plugin/PluginManager.js");
var FrameworkManager_js_1 = require("../framework/FrameworkManager.js");
var ProjectManager_js_1 = require("../project/ProjectManager.js");
var TemplateManager_js_1 = require("../template/TemplateManager.js");
exports.AssetEvents = {
    AssetImported: "asset.imported",
    AssetChanged: "asset.changed",
    AssetCompiled: "asset.compiled",
    AssetBundled: "asset.bundled",
    AssetCached: "asset.cached",
    AssetRemoved: "asset.removed",
    AssetValidated: "asset.validated",
    AssetError: "asset.error"
};
var AssetManager = /** @class */ (function () {
    function AssetManager(assetRoot, container) {
        this.assetRoot = assetRoot;
        this.registry = new AssetRegistry_js_1.AssetRegistry();
        this.cache = new AssetCache_js_1.AssetCacheManager();
        this.bundleManager = new AssetBundle_js_1.AssetBundleManager();
        this.dependencyResolver = new AssetDependency_js_1.AssetDependencyResolver();
        this.validator = new AssetValidator_js_1.AssetValidator();
        this.watcher = new AssetWatcher_js_1.AssetWatcher();
        this.thumbnail = new AssetThumbnail_js_1.AssetThumbnailGenerator();
        this.metadata = new AssetMetadata_js_1.AssetMetadataManager();
        this.serializer = new AssetSerializer_js_1.AssetSerializer();
        this.resolver = new AssetResolver_js_1.AssetResolver();
        this.loader = new AssetLoader_js_1.AssetLoader(assetRoot);
        this.importer = new AssetImporter_js_1.AssetImporterManager();
        this.exporter = new AssetExporter_js_1.AssetExporterManager();
        this.builder = new AssetBuilder_js_1.AssetBuilder();
        this.compiler = new AssetCompiler_js_1.AssetCompilerManager();
        this.pipeline = new AssetPipeline_js_1.AssetPipelineManager();
        this.storage = new AssetStorage_js_1.AssetStorage(node_path_1.default.join(assetRoot, "storage"));
        this.database = new AssetDatabase_js_1.AssetDatabase(node_path_1.default.join(assetRoot, "database.json"));
        this.container = container;
    }
    AssetManager.getInstance = function (assetRoot, container) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!!AssetManager.instance) return [3 /*break*/, 2];
                        AssetManager.instance = new AssetManager(assetRoot !== null && assetRoot !== void 0 ? assetRoot : node_path_1.default.join(process.cwd(), "Assets"), container !== null && container !== void 0 ? container : new Container_js_1.Container());
                        return [4 /*yield*/, AssetManager.instance.initialize()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/, AssetManager.instance];
                }
            });
        });
    };
    AssetManager.reset = function () {
        AssetManager.instance = new AssetManager(node_path_1.default.join(process.cwd(), "Assets"), new Container_js_1.Container());
    };
    AssetManager.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            var registry, _i, _a, asset;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.loader.loadAll()];
                    case 1:
                        registry = _b.sent();
                        for (_i = 0, _a = registry.list(); _i < _a.length; _i++) {
                            asset = _a[_i];
                            this.registry.register(asset);
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    AssetManager.prototype.import = function (filePath, outputPath) {
        return __awaiter(this, void 0, void 0, function () {
            var manifest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.importer.import(filePath, outputPath)];
                    case 1:
                        manifest = _a.sent();
                        if (manifest) {
                            EventManager_js_1.EventManager.getInstance().emit(exports.AssetEvents.AssetImported, { filePath: filePath, outputPath: outputPath }, "AssetManager");
                            return [2 /*return*/, true];
                        }
                        EventManager_js_1.EventManager.getInstance().emit(exports.AssetEvents.AssetError, { error: "Import failed" }, "AssetManager");
                        return [2 /*return*/, false];
                }
            });
        });
    };
    AssetManager.prototype.export = function (assetId, outputPath) {
        return __awaiter(this, void 0, void 0, function () {
            var asset;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        asset = this.registry.find(assetId);
                        if (!asset) {
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.exporter.export(asset, outputPath)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AssetManager.prototype.build = function () {
        return __awaiter(this, void 0, void 0, function () {
            var assets;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        assets = this.registry.list();
                        return [4 /*yield*/, this.builder.build(assets)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AssetManager.prototype.clean = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.builder.clean()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AssetManager.prototype.compile = function (assetId) {
        return __awaiter(this, void 0, void 0, function () {
            var asset, success;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        asset = this.registry.find(assetId);
                        if (!asset) {
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.compiler.compile(asset)];
                    case 1:
                        success = _a.sent();
                        if (success) {
                            EventManager_js_1.EventManager.getInstance().emit(exports.AssetEvents.AssetCompiled, { assetId: assetId }, "AssetManager");
                        }
                        return [2 /*return*/, success];
                }
            });
        });
    };
    AssetManager.prototype.bundle = function (bundleName, outputPath) {
        return __awaiter(this, void 0, void 0, function () {
            var success;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.bundleManager.build(bundleName, outputPath)];
                    case 1:
                        success = _a.sent();
                        if (success) {
                            EventManager_js_1.EventManager.getInstance().emit(exports.AssetEvents.AssetBundled, { bundleName: bundleName }, "AssetManager");
                        }
                        return [2 /*return*/, success];
                }
            });
        });
    };
    AssetManager.prototype.cacheClean = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.cache.clear();
                return [2 /*return*/];
            });
        });
    };
    AssetManager.prototype.databaseRebuild = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.database.rebuild();
                return [2 /*return*/];
            });
        });
    };
    AssetManager.prototype.validate = function (assetId) {
        return __awaiter(this, void 0, void 0, function () {
            var asset, validation;
            return __generator(this, function (_a) {
                asset = this.registry.find(assetId);
                if (!asset) {
                    return [2 /*return*/, false];
                }
                validation = this.validator.validateAsset(asset);
                if (validation.valid) {
                    EventManager_js_1.EventManager.getInstance().emit(exports.AssetEvents.AssetValidated, { assetId: assetId }, "AssetManager");
                }
                return [2 /*return*/, validation.valid];
            });
        });
    };
    AssetManager.prototype.list = function () {
        return this.registry.list();
    };
    AssetManager.prototype.find = function (assetId) {
        return this.registry.find(assetId);
    };
    AssetManager.prototype.info = function (assetId) {
        return this.registry.find(assetId);
    };
    AssetManager.prototype.remove = function (assetId) {
        var asset = this.registry.find(assetId);
        if (!asset) {
            return false;
        }
        this.registry.unregister(assetId);
        EventManager_js_1.EventManager.getInstance().emit(exports.AssetEvents.AssetRemoved, { assetId: assetId }, "AssetManager");
        return true;
    };
    AssetManager.prototype.watch = function (assetId, callback) {
        var asset = this.registry.find(assetId);
        if (asset) {
            this.watcher.watch(asset.source, callback);
        }
    };
    AssetManager.prototype.createContext = function (asset) {
        return __awaiter(this, void 0, void 0, function () {
            var workspaceManager, runtimeManager, configurationManager, eventBus, packageManager, pluginManager, frameworkManager, projectManager, templateManager;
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
                        return [4 /*yield*/, TemplateManager_js_1.TemplateManager.getInstance()];
                    case 1:
                        templateManager = _a.sent();
                        return [2 /*return*/, AssetContext_js_1.AssetContextFactory.create(runtimeManager, workspaceManager, projectManager, frameworkManager, templateManager, pluginManager, packageManager, configurationManager, this.container, eventBus, asset)];
                }
            });
        });
    };
    return AssetManager;
}());
exports.AssetManager = AssetManager;
