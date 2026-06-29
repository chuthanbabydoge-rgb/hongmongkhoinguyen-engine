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
exports.ModuleManager = void 0;
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var ModuleRegistry_js_1 = require("./ModuleRegistry.js");
var ModuleInstaller_js_1 = require("./ModuleInstaller.js");
var ModuleLoader_js_1 = require("./ModuleLoader.js");
var BuiltInModules_js_1 = require("./builtin/BuiltInModules.js");
var __dirname = node_path_1.default.dirname((0, node_url_1.fileURLToPath)(import.meta.url));
var repoRoot = node_path_1.default.resolve(__dirname, "../../../..");
var ModuleManager = /** @class */ (function () {
    function ModuleManager() {
        this.registry = new ModuleRegistry_js_1.ModuleRegistry();
        this.installer = new ModuleInstaller_js_1.ModuleInstaller(this.registry);
    }
    ModuleManager.create = function () {
        return __awaiter(this, void 0, void 0, function () {
            var manager, loader, externalRegistry, _i, BuiltInModules_1, module_1, _a, _b, module_2;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        manager = new ModuleManager();
                        loader = new ModuleLoader_js_1.ModuleLoader([
                            node_path_1.default.join(repoRoot, "modules"),
                            node_path_1.default.join(repoRoot, "plugins", "modules")
                        ]);
                        return [4 /*yield*/, loader.loadAll()];
                    case 1:
                        externalRegistry = _c.sent();
                        for (_i = 0, BuiltInModules_1 = BuiltInModules_js_1.BuiltInModules; _i < BuiltInModules_1.length; _i++) {
                            module_1 = BuiltInModules_1[_i];
                            manager.registry.register(module_1);
                        }
                        for (_a = 0, _b = externalRegistry.list(); _a < _b.length; _a++) {
                            module_2 = _b[_a];
                            if (!manager.registry.has(module_2.id)) {
                                manager.registry.register(module_2);
                            }
                        }
                        return [2 /*return*/, manager];
                }
            });
        });
    };
    ModuleManager.prototype.listAvailable = function () {
        return this.registry.list();
    };
    ModuleManager.prototype.listInstalled = function (projectRoot) {
        return this.installer.list(projectRoot);
    };
    ModuleManager.prototype.install = function (moduleId, projectRoot) {
        this.installer.install(moduleId, projectRoot);
    };
    ModuleManager.prototype.remove = function (moduleId, projectRoot) {
        this.installer.uninstall(moduleId, projectRoot);
    };
    ModuleManager.prototype.info = function (moduleId) {
        return this.registry.find(moduleId);
    };
    return ModuleManager;
}());
exports.ModuleManager = ModuleManager;
