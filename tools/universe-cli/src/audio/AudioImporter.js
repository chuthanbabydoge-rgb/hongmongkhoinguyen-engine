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
exports.AudioImporter = exports.ImportFormat = void 0;
var AudioClip_js_1 = require("./AudioClip.js");
var Audio_js_1 = require("./Audio.js");
var ImportFormat;
(function (ImportFormat) {
    ImportFormat["WAV"] = "wav";
    ImportFormat["MP3"] = "mp3";
    ImportFormat["OGG"] = "ogg";
    ImportFormat["FLAC"] = "flac";
    ImportFormat["AAC"] = "aac";
})(ImportFormat || (exports.ImportFormat = ImportFormat = {}));
var AudioImporter = /** @class */ (function () {
    function AudioImporter(format) {
        if (format === void 0) { format = ImportFormat.WAV; }
        this.format = format;
        this.scale = 1.0;
    }
    AudioImporter.prototype.setFormat = function (format) {
        this.format = format;
    };
    AudioImporter.prototype.getFormat = function () {
        return this.format;
    };
    AudioImporter.prototype.setScale = function (scale) {
        this.scale = scale;
    };
    AudioImporter.prototype.getScale = function () {
        return this.scale;
    };
    AudioImporter.prototype.import = function (filePath) {
        return __awaiter(this, void 0, void 0, function () {
            var id, name, type, format, clip, data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        id = this.generateId(filePath);
                        name = this.extractName(filePath);
                        type = this.detectType(filePath);
                        format = this.mapFormat(this.format);
                        clip = new AudioClip_js_1.AudioClip(id, name, type, format, 0);
                        return [4 /*yield*/, this.readFile(filePath)];
                    case 1:
                        data = _a.sent();
                        clip.load(data);
                        return [2 /*return*/, clip];
                }
            });
        });
    };
    AudioImporter.prototype.importMultiple = function (filePaths) {
        return __awaiter(this, void 0, void 0, function () {
            var clips, _i, filePaths_1, path, clip, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        clips = [];
                        _i = 0, filePaths_1 = filePaths;
                        _a.label = 1;
                    case 1:
                        if (!(_i < filePaths_1.length)) return [3 /*break*/, 6];
                        path = filePaths_1[_i];
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, this.import(path)];
                    case 3:
                        clip = _a.sent();
                        clips.push(clip);
                        return [3 /*break*/, 5];
                    case 4:
                        error_1 = _a.sent();
                        console.error("Failed to import ".concat(path, ":"), error_1);
                        return [3 /*break*/, 5];
                    case 5:
                        _i++;
                        return [3 /*break*/, 1];
                    case 6: return [2 /*return*/, clips];
                }
            });
        });
    };
    AudioImporter.prototype.generateId = function (filePath) {
        return "audio_" + Buffer.from(filePath).toString("base64").substring(0, 16);
    };
    AudioImporter.prototype.extractName = function (filePath) {
        var parts = filePath.split(/[/\\]/);
        return parts[parts.length - 1].replace(/\.[^.]+$/, "");
    };
    AudioImporter.prototype.detectType = function (filePath) {
        var lower = filePath.toLowerCase();
        if (lower.includes("music"))
            return Audio_js_1.AudioType.Music;
        if (lower.includes("sfx") || lower.includes("sound"))
            return Audio_js_1.AudioType.SFX;
        if (lower.includes("voice") || lower.includes("speech"))
            return Audio_js_1.AudioType.Voice;
        if (lower.includes("ambient") || lower.includes("bgm"))
            return Audio_js_1.AudioType.Ambient;
        if (lower.includes("ui"))
            return Audio_js_1.AudioType.UI;
        return Audio_js_1.AudioType.SFX;
    };
    AudioImporter.prototype.mapFormat = function (importFormat) {
        switch (importFormat) {
            case ImportFormat.WAV: return Audio_js_1.AudioFormat.WAV;
            case ImportFormat.MP3: return Audio_js_1.AudioFormat.MP3;
            case ImportFormat.OGG: return Audio_js_1.AudioFormat.OGG;
            case ImportFormat.FLAC: return Audio_js_1.AudioFormat.FLAC;
            case ImportFormat.AAC: return Audio_js_1.AudioFormat.AAC;
            default: return Audio_js_1.AudioFormat.WAV;
        }
    };
    AudioImporter.prototype.readFile = function (filePath) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // File reading implementation
                return [2 /*return*/, new ArrayBuffer(0)];
            });
        });
    };
    AudioImporter.prototype.clone = function () {
        var clone = new AudioImporter(this.format);
        clone.scale = this.scale;
        return clone;
    };
    return AudioImporter;
}());
exports.AudioImporter = AudioImporter;
