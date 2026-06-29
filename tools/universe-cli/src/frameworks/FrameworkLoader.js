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
exports.FrameworkLoader = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var FrameworkRegistry_js_1 = require("./FrameworkRegistry.js");
var FrameworkLoader = /** @class */ (function () {
    function FrameworkLoader(roots) {
        this.roots = roots;
    }
    FrameworkLoader.prototype.loadAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var registry, _i, _a, root, _b, _c, entry, frameworkDir, candidate, loaded;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        registry = new FrameworkRegistry_js_1.FrameworkRegistry();
                        _i = 0, _a = this.paths();
                        _d.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 6];
                        root = _a[_i];
                        if (!node_fs_1.default.existsSync(root) || !node_fs_1.default.statSync(root).isDirectory()) {
                            return [3 /*break*/, 5];
                        }
                        _b = 0, _c = node_fs_1.default.readdirSync(root, { withFileTypes: true });
                        _d.label = 2;
                    case 2:
                        if (!(_b < _c.length)) return [3 /*break*/, 5];
                        entry = _c[_b];
                        if (!entry.isDirectory()) {
                            return [3 /*break*/, 4];
                        }
                        frameworkDir = node_path_1.default.join(root, entry.name);
                        candidate = this.findFrameworkFile(frameworkDir);
                        if (!candidate) {
                            return [3 /*break*/, 4];
                        }
                        return [4 /*yield*/, this.importFramework(candidate)];
                    case 3:
                        loaded = _d.sent();
                        if (loaded) {
                            registry.register(loaded);
                        }
                        _d.label = 4;
                    case 4:
                        _b++;
                        return [3 /*break*/, 2];
                    case 5:
                        _i++;
                        return [3 /*break*/, 1];
                    case 6: return [2 /*return*/, registry];
                }
            });
        });
    };
    FrameworkLoader.prototype.paths = function () {
        return this.roots.map(function (root) { return node_path_1.default.resolve(root); });
    };
    FrameworkLoader.prototype.findFrameworkFile = function (frameworkDir) {
        var candidates = ["index.ts", "index.js", "framework.ts", "framework.js"];
        for (var _i = 0, candidates_1 = candidates; _i < candidates_1.length; _i++) {
            var candidate = candidates_1[_i];
            var candidatePath = node_path_1.default.join(frameworkDir, candidate);
            if (node_fs_1.default.existsSync(candidatePath)) {
                return candidatePath;
            }
        }
        return undefined;
    };
    FrameworkLoader.prototype.importFramework = function (frameworkPath) {
        return __awaiter(this, void 0, void 0, function () {
            var imported, FrameworkClass, instance;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, Promise.resolve("".concat((0, node_url_1.pathToFileURL)(frameworkPath).href)).then(function (s) { return require(s); })];
                    case 1:
                        imported = _b.sent();
                        FrameworkClass = (_a = imported.default) !== null && _a !== void 0 ? _a : imported.Framework;
                        if (!FrameworkClass) {
                            return [2 /*return*/, undefined];
                        }
                        instance = new FrameworkClass();
                        if (!instance.id || typeof instance.install !== "function") {
                            return [2 /*return*/, undefined];
                        }
                        return [2 /*return*/, instance];
                }
            });
        });
    };
    return FrameworkLoader;
}());
exports.FrameworkLoader = FrameworkLoader;
