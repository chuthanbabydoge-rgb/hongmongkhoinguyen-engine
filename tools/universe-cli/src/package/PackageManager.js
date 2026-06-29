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
exports.PackageManager = exports.PackageEvents = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var PackageManifest_js_1 = require("./PackageManifest.js");
var PackageLock_js_1 = require("./PackageLock.js");
var PackageRegistry_js_1 = require("./PackageRegistry.js");
var PackageCache_js_1 = require("./PackageCache.js");
var PackageInstaller_js_1 = require("./PackageInstaller.js");
var PackageResolver_js_1 = require("./PackageResolver.js");
var PackageDownloader_js_1 = require("./PackageDownloader.js");
var PackageValidator_js_1 = require("./PackageValidator.js");
var PackagePublisher_js_1 = require("./PackagePublisher.js");
var PackageDependency_js_1 = require("./PackageDependency.js");
var PackageLogger_js_1 = require("./PackageLogger.js");
var EventManager_js_1 = require("../events/EventManager.js");
exports.PackageEvents = {
    PackageInstalling: "package.installing",
    PackageInstalled: "package.installed",
    PackageRemoved: "package.removed",
    PackageUpdated: "package.updated",
    PackagePublished: "package.published"
};
var PackageManager = /** @class */ (function () {
    function PackageManager(root) {
        this.registry = new PackageRegistry_js_1.PackageRegistry();
        this.validator = new PackageValidator_js_1.PackageValidator();
        this.publisher = new PackagePublisher_js_1.PackagePublisher();
        this.dependencyResolver = new PackageDependency_js_1.PackageDependencyResolver();
        this.cache = new PackageCache_js_1.PackageCache(root);
        var downloader = new PackageDownloader_js_1.PackageDownloader();
        this.installer = new PackageInstaller_js_1.PackageInstaller(this.cache, downloader, this.validator);
        this.resolver = new PackageResolver_js_1.PackageResolver(this.registry);
        this.lock = this.loadLock(root);
    }
    PackageManager.getInstance = function (root) {
        if (!PackageManager.instance) {
            PackageManager.instance = new PackageManager(root !== null && root !== void 0 ? root : process.cwd());
        }
        return PackageManager.instance;
    };
    PackageManager.reset = function () {
        PackageManager.instance = new PackageManager(process.cwd());
    };
    PackageManager.prototype.loadLock = function (root) {
        var lockPath = node_path_1.default.join(root, "hmk-lock.json");
        if (node_fs_1.default.existsSync(lockPath)) {
            return PackageLock_js_1.PackageLockManager.parse(node_fs_1.default.readFileSync(lockPath, "utf8"));
        }
        return PackageLock_js_1.PackageLockManager.create();
    };
    PackageManager.prototype.saveLock = function (root) {
        var lockPath = node_path_1.default.join(root, "hmk-lock.json");
        node_fs_1.default.writeFileSync(lockPath, PackageLock_js_1.PackageLockManager.stringify(this.lock));
    };
    PackageManager.prototype.install = function (packageName, version) {
        return __awaiter(this, void 0, void 0, function () {
            var pkg;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        PackageLogger_js_1.PackageLogger.log("Installing ".concat(packageName).concat(version ? "@".concat(version) : "", "..."));
                        EventManager_js_1.EventManager.getInstance().emit(exports.PackageEvents.PackageInstalling, { name: packageName, version: version }, "PackageManager");
                        pkg = this.resolver.resolve(packageName, version);
                        if (!pkg) {
                            throw new Error("Package not found: ".concat(packageName));
                        }
                        return [4 /*yield*/, this.installer.install(pkg, process.cwd())];
                    case 1:
                        _b.sent();
                        PackageLock_js_1.PackageLockManager.addPackage(this.lock, packageName, {
                            name: packageName,
                            version: pkg.version,
                            resolved: (_a = pkg.path) !== null && _a !== void 0 ? _a : "",
                            dependencies: pkg.dependencies
                        });
                        this.saveLock(process.cwd());
                        pkg.installed = true;
                        this.registry.register(pkg);
                        EventManager_js_1.EventManager.getInstance().emit(exports.PackageEvents.PackageInstalled, { name: packageName, version: pkg.version }, "PackageManager");
                        PackageLogger_js_1.PackageLogger.success("Successfully installed ".concat(packageName, "@").concat(pkg.version));
                        return [2 /*return*/];
                }
            });
        });
    };
    PackageManager.prototype.remove = function (packageName) {
        return __awaiter(this, void 0, void 0, function () {
            var pkg;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        PackageLogger_js_1.PackageLogger.log("Removing ".concat(packageName, "..."));
                        EventManager_js_1.EventManager.getInstance().emit(exports.PackageEvents.PackageRemoved, { name: packageName }, "PackageManager");
                        return [4 /*yield*/, this.installer.uninstall(packageName, process.cwd())];
                    case 1:
                        _a.sent();
                        PackageLock_js_1.PackageLockManager.removePackage(this.lock, packageName);
                        this.saveLock(process.cwd());
                        pkg = this.registry.get(packageName);
                        if (pkg) {
                            pkg.installed = false;
                        }
                        EventManager_js_1.EventManager.getInstance().emit(exports.PackageEvents.PackageRemoved, { name: packageName }, "PackageManager");
                        PackageLogger_js_1.PackageLogger.success("Successfully removed ".concat(packageName));
                        return [2 /*return*/];
                }
            });
        });
    };
    PackageManager.prototype.update = function (packageName) {
        return __awaiter(this, void 0, void 0, function () {
            var pkg;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        PackageLogger_js_1.PackageLogger.log("Updating ".concat(packageName, "..."));
                        EventManager_js_1.EventManager.getInstance().emit(exports.PackageEvents.PackageUpdated, { name: packageName }, "PackageManager");
                        pkg = this.resolver.resolveLatest(packageName);
                        if (!pkg) {
                            throw new Error("Package not found: ".concat(packageName));
                        }
                        return [4 /*yield*/, this.remove(packageName)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.install(packageName, pkg.version)];
                    case 2:
                        _a.sent();
                        PackageLogger_js_1.PackageLogger.success("Successfully updated ".concat(packageName, " to ").concat(pkg.version));
                        return [2 /*return*/];
                }
            });
        });
    };
    PackageManager.prototype.list = function () {
        return this.registry.getAll().filter(function (p) { return p.installed; });
    };
    PackageManager.prototype.search = function (keyword) {
        return this.registry.search(keyword);
    };
    PackageManager.prototype.info = function (packageName) {
        var pkg = this.registry.get(packageName);
        return pkg !== null && pkg !== void 0 ? pkg : null;
    };
    PackageManager.prototype.publish = function (manifestPath, tarballPath) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.publisher.publish(manifestPath, tarballPath)];
                    case 1:
                        _a.sent();
                        EventManager_js_1.EventManager.getInstance().emit(exports.PackageEvents.PackagePublished, {}, "PackageManager");
                        return [2 /*return*/];
                }
            });
        });
    };
    PackageManager.prototype.validate = function (manifestPath) {
        var content = node_fs_1.default.readFileSync(manifestPath, "utf8");
        var manifest = PackageManifest_js_1.PackageManifestParser.parse(content);
        return this.validator.validateManifest(manifest);
    };
    PackageManager.prototype.cleanCache = function () {
        this.cache.clean();
        PackageLogger_js_1.PackageLogger.success("Package cache cleaned");
    };
    PackageManager.prototype.getLock = function () {
        return this.lock;
    };
    return PackageManager;
}());
exports.PackageManager = PackageManager;
