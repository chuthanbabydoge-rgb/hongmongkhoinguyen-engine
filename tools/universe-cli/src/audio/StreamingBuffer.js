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
exports.StreamingBuffer = void 0;
var StreamingBuffer = /** @class */ (function () {
    function StreamingBuffer() {
        this.buffers = [];
        this.writeIndex = 0;
        this.readIndex = 0;
        this.bufferSize = 4096;
        this.maxBuffers = 10;
    }
    StreamingBuffer.prototype.initialize = function (bufferSize) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.bufferSize = bufferSize;
                this.buffers = [];
                this.writeIndex = 0;
                this.readIndex = 0;
                return [2 /*return*/];
            });
        });
    };
    StreamingBuffer.prototype.shutdown = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.buffers = [];
                return [2 /*return*/];
            });
        });
    };
    StreamingBuffer.prototype.write = function (data) {
        if (this.buffers.length < this.maxBuffers) {
            this.buffers.push(data);
            this.writeIndex++;
        }
    };
    StreamingBuffer.prototype.readChunk = function () {
        return __awaiter(this, void 0, void 0, function () {
            var chunk;
            return __generator(this, function (_a) {
                if (this.readIndex >= this.buffers.length) {
                    return [2 /*return*/, null];
                }
                chunk = this.buffers[this.readIndex];
                this.readIndex++;
                return [2 /*return*/, chunk];
            });
        });
    };
    StreamingBuffer.prototype.getBufferedAmount = function () {
        return this.buffers.length * this.bufferSize;
    };
    StreamingBuffer.prototype.getCapacity = function () {
        return this.maxBuffers * this.bufferSize;
    };
    StreamingBuffer.prototype.getBufferCount = function () {
        return this.buffers.length;
    };
    StreamingBuffer.prototype.clear = function () {
        this.buffers = [];
        this.writeIndex = 0;
        this.readIndex = 0;
    };
    StreamingBuffer.prototype.isFull = function () {
        return this.buffers.length >= this.maxBuffers;
    };
    StreamingBuffer.prototype.isEmpty = function () {
        return this.buffers.length === 0;
    };
    StreamingBuffer.prototype.clone = function () {
        var clone = new StreamingBuffer();
        clone.bufferSize = this.bufferSize;
        clone.maxBuffers = this.maxBuffers;
        return clone;
    };
    return StreamingBuffer;
}());
exports.StreamingBuffer = StreamingBuffer;
