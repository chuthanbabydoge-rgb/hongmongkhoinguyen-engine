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
exports.AudioExporter = exports.ExportFormat = void 0;
var ExportFormat;
(function (ExportFormat) {
    ExportFormat["WAV"] = "wav";
    ExportFormat["MP3"] = "mp3";
    ExportFormat["OGG"] = "ogg";
    ExportFormat["FLAC"] = "flac";
    ExportFormat["AAC"] = "aac";
})(ExportFormat || (exports.ExportFormat = ExportFormat = {}));
var AudioExporter = /** @class */ (function () {
    function AudioExporter(format) {
        if (format === void 0) { format = ExportFormat.WAV; }
        this.format = format;
        this.quality = 1.0;
        this.optimize = false;
    }
    AudioExporter.prototype.setFormat = function (format) {
        this.format = format;
    };
    AudioExporter.prototype.getFormat = function () {
        return this.format;
    };
    AudioExporter.prototype.setQuality = function (quality) {
        this.quality = Math.max(0, Math.min(1, quality));
    };
    AudioExporter.prototype.getQuality = function () {
        return this.quality;
    };
    AudioExporter.prototype.setOptimize = function (optimize) {
        this.optimize = optimize;
    };
    AudioExporter.prototype.isOptimized = function () {
        return this.optimize;
    };
    AudioExporter.prototype.export = function (clip, filePath) {
        return __awaiter(this, void 0, void 0, function () {
            var data, processedData;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        data = clip.data;
                        if (!data) {
                            throw new Error("Clip has no data to export");
                        }
                        processedData = this.processData(data);
                        return [4 /*yield*/, this.writeFile(filePath, processedData)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AudioExporter.prototype.exportMultiple = function (clips, directory) {
        return __awaiter(this, void 0, void 0, function () {
            var _i, clips_1, clip, filePath;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _i = 0, clips_1 = clips;
                        _a.label = 1;
                    case 1:
                        if (!(_i < clips_1.length)) return [3 /*break*/, 4];
                        clip = clips_1[_i];
                        filePath = "".concat(directory, "/").concat(clip.name, ".").concat(this.format);
                        return [4 /*yield*/, this.export(clip, filePath)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    AudioExporter.prototype.processData = function (data) {
        if (this.optimize) {
            return this.optimizeData(data);
        }
        return data;
    };
    AudioExporter.prototype.optimizeData = function (data) {
        // Data optimization implementation
        return data;
    };
    AudioExporter.prototype.writeFile = function (filePath, data) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    AudioExporter.prototype.clone = function () {
        var clone = new AudioExporter(this.format);
        clone.quality = this.quality;
        clone.optimize = this.optimize;
        return clone;
    };
    return AudioExporter;
}());
exports.AudioExporter = AudioExporter;
