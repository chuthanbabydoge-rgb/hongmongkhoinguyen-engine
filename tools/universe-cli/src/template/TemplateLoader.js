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
exports.TemplateLoader = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var TemplateRegistry_js_1 = require("./TemplateRegistry.js");
var __dirname = node_path_1.default.dirname((0, node_url_1.fileURLToPath)(import.meta.url));
var TemplateLoader = /** @class */ (function () {
    function TemplateLoader(roots) {
        this.roots = roots;
    }
    TemplateLoader.prototype.loadAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var registry, paths, _i, paths_1, root, entries, _a, entries_1, entry, templatePath, modulePath, template;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        registry = new TemplateRegistry_js_1.TemplateRegistry();
                        paths = this.resolveRoots();
                        _i = 0, paths_1 = paths;
                        _b.label = 1;
                    case 1:
                        if (!(_i < paths_1.length)) return [3 /*break*/, 6];
                        root = paths_1[_i];
                        if (!node_fs_1.default.existsSync(root) || !node_fs_1.default.statSync(root).isDirectory()) {
                            return [3 /*break*/, 5];
                        }
                        entries = node_fs_1.default.readdirSync(root, { withFileTypes: true });
                        _a = 0, entries_1 = entries;
                        _b.label = 2;
                    case 2:
                        if (!(_a < entries_1.length)) return [3 /*break*/, 5];
                        entry = entries_1[_a];
                        if (!entry.isDirectory()) {
                            return [3 /*break*/, 4];
                        }
                        templatePath = node_path_1.default.join(root, entry.name);
                        modulePath = this.findModule(templatePath);
                        if (!modulePath) {
                            return [3 /*break*/, 4];
                        }
                        return [4 /*yield*/, this.importTemplate(modulePath)];
                    case 3:
                        template = _b.sent();
                        if (template) {
                            registry.register(template);
                        }
                        _b.label = 4;
                    case 4:
                        _a++;
                        return [3 /*break*/, 2];
                    case 5:
                        _i++;
                        return [3 /*break*/, 1];
                    case 6: return [2 /*return*/, registry];
                }
            });
        });
    };
    TemplateLoader.prototype.resolveRoots = function () {
        return this.roots.map(function (root) {
            if (node_path_1.default.isAbsolute(root)) {
                return root;
            }
            return node_path_1.default.resolve(__dirname, root);
        });
    };
    TemplateLoader.prototype.findModule = function (templateDir) {
        var candidates = ["index.ts", "index.js", "template.ts", "template.js"];
        for (var _i = 0, candidates_1 = candidates; _i < candidates_1.length; _i++) {
            var candidate = candidates_1[_i];
            var candidatePath = node_path_1.default.join(templateDir, candidate);
            if (node_fs_1.default.existsSync(candidatePath)) {
                return candidatePath;
            }
        }
        return undefined;
    };
    TemplateLoader.prototype.importTemplate = function (modulePath) {
        return __awaiter(this, void 0, void 0, function () {
            var moduleUrl, imported, TemplateClass, template;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        moduleUrl = (0, node_url_1.pathToFileURL)(modulePath).href;
                        return [4 /*yield*/, Promise.resolve("".concat(moduleUrl)).then(function (s) { return require(s); })];
                    case 1:
                        imported = _b.sent();
                        TemplateClass = (_a = imported.default) !== null && _a !== void 0 ? _a : imported.Template;
                        if (!TemplateClass) {
                            return [2 /*return*/, undefined];
                        }
                        template = new TemplateClass();
                        if (!template.id || typeof template.create !== "function") {
                            return [2 /*return*/, undefined];
                        }
                        return [2 /*return*/, template];
                }
            });
        });
    };
    return TemplateLoader;
}());
exports.TemplateLoader = TemplateLoader;
