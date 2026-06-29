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
exports.TextureGPUUploader = void 0;
var TextureGPUUploader = /** @class */ (function () {
    function TextureGPUUploader() {
        this.uploadQueue = [];
        this.activeUploads = new Map();
    }
    TextureGPUUploader.prototype.upload = function (textureId, data, options) {
        if (options === void 0) { options = { async: true, stagingBuffer: true, priority: "normal" }; }
        var task = {
            textureId: textureId,
            data: data,
            options: options,
            status: "pending",
            progress: 0
        };
        if (options.async) {
            this.uploadQueue.push(task);
            this.processQueue();
            return new Promise(function (resolve, reject) {
                task.resolve = resolve;
                task.reject = reject;
            });
        }
        else {
            return this.uploadSync(task);
        }
    };
    TextureGPUUploader.prototype.processQueue = function () {
        return __awaiter(this, void 0, void 0, function () {
            var sortedQueue, _i, sortedQueue_1, task;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        sortedQueue = this.uploadQueue.sort(function (a, b) {
                            var priorityOrder = { high: 0, normal: 1, low: 2 };
                            return priorityOrder[a.options.priority] - priorityOrder[b.options.priority];
                        });
                        _i = 0, sortedQueue_1 = sortedQueue;
                        _a.label = 1;
                    case 1:
                        if (!(_i < sortedQueue_1.length)) return [3 /*break*/, 4];
                        task = sortedQueue_1[_i];
                        if (!(task.status === "pending")) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.uploadAsync(task)];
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
    TextureGPUUploader.prototype.uploadAsync = function (task) {
        return __awaiter(this, void 0, void 0, function () {
            var error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        task.status = "uploading";
                        this.activeUploads.set(task.textureId, task);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        // Simulate async upload
                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 10); })];
                    case 2:
                        // Simulate async upload
                        _a.sent();
                        task.progress = 100;
                        task.status = "completed";
                        this.activeUploads.delete(task.textureId);
                        if (task.resolve)
                            task.resolve();
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _a.sent();
                        task.status = "failed";
                        this.activeUploads.delete(task.textureId);
                        if (task.reject)
                            task.reject(error_1 instanceof Error ? error_1 : new Error(String(error_1)));
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    TextureGPUUploader.prototype.uploadSync = function (task) {
        task.status = "uploading";
        task.progress = 100;
        task.status = "completed";
        return Promise.resolve();
    };
    TextureGPUUploader.prototype.getUploadStatus = function (textureId) {
        return this.activeUploads.get(textureId);
    };
    TextureGPUUploader.prototype.cancelUpload = function (textureId) {
        var task = this.activeUploads.get(textureId);
        if (task && task.status === "uploading") {
            task.status = "cancelled";
            this.activeUploads.delete(textureId);
            return true;
        }
        return false;
    };
    return TextureGPUUploader;
}());
exports.TextureGPUUploader = TextureGPUUploader;
