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
exports.TextureManager = exports.TextureEvents = void 0;
var TextureRegistry_js_1 = require("./TextureRegistry.js");
var TextureImporter_js_1 = require("./TextureImporter.js");
var TextureExporter_js_1 = require("./TextureExporter.js");
var TextureCompressor_js_1 = require("./TextureCompressor.js");
var TextureAtlas_js_1 = require("./TextureAtlas.js");
var TextureCache_js_1 = require("./TextureCache.js");
var TextureStreaming_js_1 = require("./TextureStreaming.js");
var TextureValidator_js_1 = require("./TextureValidator.js");
var TextureLifecycle_js_1 = require("./TextureLifecycle.js");
var TextureAPI_js_1 = require("./TextureAPI.js");
var EventManager_js_1 = require("../events/EventManager.js");
exports.TextureEvents = {
    TextureImported: "texture.imported",
    TextureLoaded: "texture.loaded",
    TextureStreaming: "texture.streaming",
    TextureCached: "texture.cached",
    TextureUnloaded: "texture.unloaded",
    TextureDestroyed: "texture.destroyed"
};
var TextureManager = /** @class */ (function (_super) {
    __extends(TextureManager, _super);
    function TextureManager() {
        var _this = _super.call(this) || this;
        _this.registry = new TextureRegistry_js_1.TextureRegistry();
        _this.importer = new TextureImporter_js_1.TextureImporter();
        _this.exporter = new TextureExporter_js_1.TextureExporter();
        _this.compressor = new TextureCompressor_js_1.TextureCompressor();
        _this.textureAtlas = new TextureAtlas_js_1.TextureAtlas();
        _this.textureCache = new TextureCache_js_1.TextureCache();
        _this.streaming = new TextureStreaming_js_1.TextureStreaming();
        _this.validator = new TextureValidator_js_1.TextureValidator();
        _this.lifecycle = new TextureLifecycle_js_1.TextureLifecycle();
        return _this;
    }
    TextureManager.getInstance = function () {
        if (!TextureManager.instance) {
            TextureManager.instance = new TextureManager();
        }
        return TextureManager.instance;
    };
    TextureManager.reset = function () {
        TextureManager.instance = new TextureManager();
    };
    TextureManager.prototype.import = function (path, type) {
        return __awaiter(this, void 0, void 0, function () {
            var texture;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.importer.import(path, type)];
                    case 1:
                        texture = _a.sent();
                        if (texture) {
                            this.registry.register(texture);
                            EventManager_js_1.EventManager.getInstance().emit(exports.TextureEvents.TextureImported, { textureId: texture.id }, "TextureManager");
                        }
                        return [2 /*return*/, texture];
                }
            });
        });
    };
    TextureManager.prototype.export = function (textureId, path) {
        return __awaiter(this, void 0, void 0, function () {
            var texture;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        texture = this.registry.find(textureId);
                        if (!texture) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.exporter.export(texture, path)];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2: return [2 /*return*/, false];
                }
            });
        });
    };
    TextureManager.prototype.compress = function (textureId, format) {
        return __awaiter(this, void 0, void 0, function () {
            var texture;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        texture = this.registry.find(textureId);
                        if (!texture) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.compressor.compress(texture, format)];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2: return [2 /*return*/, false];
                }
            });
        });
    };
    TextureManager.prototype.createAtlas = function (textureIds) {
        return __awaiter(this, void 0, void 0, function () {
            var textures;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        textures = textureIds.map(function (id) { return _this.registry.find(id); }).filter(function (t) { return t !== undefined; });
                        return [4 /*yield*/, this.textureAtlas.create(textures)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    TextureManager.prototype.addToCache = function (textureId) {
        var texture = this.registry.find(textureId);
        if (texture) {
            this.textureCache.add(texture);
            EventManager_js_1.EventManager.getInstance().emit(exports.TextureEvents.TextureCached, { textureId: textureId }, "TextureManager");
            return true;
        }
        return false;
    };
    TextureManager.prototype.stream = function (textureId, priority) {
        var texture = this.registry.find(textureId);
        if (texture) {
            this.streaming.load(texture, priority);
            EventManager_js_1.EventManager.getInstance().emit(exports.TextureEvents.TextureStreaming, { textureId: textureId }, "TextureManager");
            return true;
        }
        return false;
    };
    TextureManager.prototype.validate = function (textureId) {
        var texture = this.registry.find(textureId);
        if (texture) {
            return this.validator.validate(texture).valid;
        }
        return false;
    };
    TextureManager.prototype.list = function () {
        return this.registry.list();
    };
    TextureManager.prototype.find = function (textureId) {
        return this.registry.find(textureId);
    };
    return TextureManager;
}(TextureAPI_js_1.BaseTextureSDK));
exports.TextureManager = TextureManager;
