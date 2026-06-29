"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.SceneBuilder = void 0;
var SceneNode_js_1 = require("./SceneNode.js");
var SceneBuilder = /** @class */ (function () {
    function SceneBuilder() {
        this.metadata = {};
        this.settings = {};
        this.rootNode = null;
        this.customData = {};
    }
    SceneBuilder.prototype.setId = function (id) {
        this.metadata.id = id;
        return this;
    };
    SceneBuilder.prototype.setName = function (name) {
        this.metadata.name = name;
        return this;
    };
    SceneBuilder.prototype.setVersion = function (version) {
        this.metadata.version = version;
        return this;
    };
    SceneBuilder.prototype.setAuthor = function (author) {
        this.metadata.author = author;
        return this;
    };
    SceneBuilder.prototype.setDescription = function (description) {
        this.metadata.description = description;
        return this;
    };
    SceneBuilder.prototype.setSettings = function (settings) {
        this.settings = settings;
        return this;
    };
    SceneBuilder.prototype.setRootNode = function (node) {
        this.rootNode = node;
        return this;
    };
    SceneBuilder.prototype.setCustomData = function (key, value) {
        this.customData[key] = value;
        return this;
    };
    SceneBuilder.prototype.createEmptyScene = function () {
        var _a, _b, _c, _d, _e;
        var now = new Date().toISOString();
        var rootNode = new SceneNode_js_1.SceneNodeImpl("root", "Root");
        return {
            id: (_a = this.metadata.id) !== null && _a !== void 0 ? _a : "untitled",
            name: (_b = this.metadata.name) !== null && _b !== void 0 ? _b : "Untitled Scene",
            version: (_c = this.metadata.version) !== null && _c !== void 0 ? _c : "1.0.0",
            author: (_d = this.metadata.author) !== null && _d !== void 0 ? _d : "HongMongKhoiNguyen",
            description: this.metadata.description,
            createdAt: now,
            updatedAt: now,
            rootNode: (_e = this.rootNode) !== null && _e !== void 0 ? _e : rootNode,
            metadata: this.customData,
            settings: this.settings,
            validate: function () {
                return !!this.id && !!this.name && !!this.rootNode;
            },
            save: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            },
            load: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            }
        };
    };
    SceneBuilder.prototype.createFromTemplate = function (template) {
        var _a;
        var now = new Date().toISOString();
        var rootNode = new SceneNode_js_1.SceneNodeImpl("root", "Root");
        return {
            id: template.id,
            name: template.name,
            version: template.version,
            author: template.author,
            description: template.description,
            createdAt: now,
            updatedAt: now,
            rootNode: rootNode,
            metadata: (_a = template.metadata) !== null && _a !== void 0 ? _a : {},
            settings: template.settings,
            validate: function () {
                return !!this.id && !!this.name && !!this.rootNode;
            },
            save: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            },
            load: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            }
        };
    };
    SceneBuilder.prototype.cloneScene = function (scene) {
        var now = new Date().toISOString();
        return __assign(__assign({}, scene), { id: "".concat(scene.id, "_clone"), name: "".concat(scene.name, " (Clone)"), createdAt: now, updatedAt: now, rootNode: scene.rootNode.clone(), validate: function () {
                return !!this.id && !!this.name && !!this.rootNode;
            }, save: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            }, load: function () {
                return __awaiter(this, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, true];
                    });
                });
            } });
    };
    return SceneBuilder;
}());
exports.SceneBuilder = SceneBuilder;
