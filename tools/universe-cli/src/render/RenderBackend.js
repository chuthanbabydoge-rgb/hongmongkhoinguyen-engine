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
exports.WebGPURenderer = exports.MetalRenderer = exports.DirectX12Renderer = exports.VulkanRenderer = exports.OpenGLRenderer = exports.NullRenderer = exports.RenderBackend = void 0;
var RenderBackend = /** @class */ (function () {
    function RenderBackend() {
    }
    return RenderBackend;
}());
exports.RenderBackend = RenderBackend;
var NullRenderer = /** @class */ (function (_super) {
    __extends(NullRenderer, _super);
    function NullRenderer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.type = "Null";
        _this.name = "Null Renderer";
        return _this;
    }
    NullRenderer.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, true];
            });
        });
    };
    NullRenderer.prototype.shutdown = function () {
        // No-op
    };
    NullRenderer.prototype.resize = function (width, height) {
        // No-op
    };
    NullRenderer.prototype.beginFrame = function () {
        // No-op
    };
    NullRenderer.prototype.endFrame = function () {
        // No-op
    };
    NullRenderer.prototype.present = function () {
        // No-op
    };
    return NullRenderer;
}(RenderBackend));
exports.NullRenderer = NullRenderer;
var OpenGLRenderer = /** @class */ (function (_super) {
    __extends(OpenGLRenderer, _super);
    function OpenGLRenderer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.type = "OpenGL";
        _this.name = "OpenGL Renderer";
        return _this;
    }
    OpenGLRenderer.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // Stub
                return [2 /*return*/, true];
            });
        });
    };
    OpenGLRenderer.prototype.shutdown = function () {
        // Stub
    };
    OpenGLRenderer.prototype.resize = function (width, height) {
        // Stub
    };
    OpenGLRenderer.prototype.beginFrame = function () {
        // Stub
    };
    OpenGLRenderer.prototype.endFrame = function () {
        // Stub
    };
    OpenGLRenderer.prototype.present = function () {
        // Stub
    };
    return OpenGLRenderer;
}(RenderBackend));
exports.OpenGLRenderer = OpenGLRenderer;
var VulkanRenderer = /** @class */ (function (_super) {
    __extends(VulkanRenderer, _super);
    function VulkanRenderer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.type = "Vulkan";
        _this.name = "Vulkan Renderer";
        return _this;
    }
    VulkanRenderer.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // Stub
                return [2 /*return*/, true];
            });
        });
    };
    VulkanRenderer.prototype.shutdown = function () {
        // Stub
    };
    VulkanRenderer.prototype.resize = function (width, height) {
        // Stub
    };
    VulkanRenderer.prototype.beginFrame = function () {
        // Stub
    };
    VulkanRenderer.prototype.endFrame = function () {
        // Stub
    };
    VulkanRenderer.prototype.present = function () {
        // Stub
    };
    return VulkanRenderer;
}(RenderBackend));
exports.VulkanRenderer = VulkanRenderer;
var DirectX12Renderer = /** @class */ (function (_super) {
    __extends(DirectX12Renderer, _super);
    function DirectX12Renderer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.type = "DirectX12";
        _this.name = "DirectX 12 Renderer";
        return _this;
    }
    DirectX12Renderer.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // Stub
                return [2 /*return*/, true];
            });
        });
    };
    DirectX12Renderer.prototype.shutdown = function () {
        // Stub
    };
    DirectX12Renderer.prototype.resize = function (width, height) {
        // Stub
    };
    DirectX12Renderer.prototype.beginFrame = function () {
        // Stub
    };
    DirectX12Renderer.prototype.endFrame = function () {
        // Stub
    };
    DirectX12Renderer.prototype.present = function () {
        // Stub
    };
    return DirectX12Renderer;
}(RenderBackend));
exports.DirectX12Renderer = DirectX12Renderer;
var MetalRenderer = /** @class */ (function (_super) {
    __extends(MetalRenderer, _super);
    function MetalRenderer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.type = "Metal";
        _this.name = "Metal Renderer";
        return _this;
    }
    MetalRenderer.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // Stub
                return [2 /*return*/, true];
            });
        });
    };
    MetalRenderer.prototype.shutdown = function () {
        // Stub
    };
    MetalRenderer.prototype.resize = function (width, height) {
        // Stub
    };
    MetalRenderer.prototype.beginFrame = function () {
        // Stub
    };
    MetalRenderer.prototype.endFrame = function () {
        // Stub
    };
    MetalRenderer.prototype.present = function () {
        // Stub
    };
    return MetalRenderer;
}(RenderBackend));
exports.MetalRenderer = MetalRenderer;
var WebGPURenderer = /** @class */ (function (_super) {
    __extends(WebGPURenderer, _super);
    function WebGPURenderer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.type = "WebGPU";
        _this.name = "WebGPU Renderer";
        return _this;
    }
    WebGPURenderer.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // Stub
                return [2 /*return*/, true];
            });
        });
    };
    WebGPURenderer.prototype.shutdown = function () {
        // Stub
    };
    WebGPURenderer.prototype.resize = function (width, height) {
        // Stub
    };
    WebGPURenderer.prototype.beginFrame = function () {
        // Stub
    };
    WebGPURenderer.prototype.endFrame = function () {
        // Stub
    };
    WebGPURenderer.prototype.present = function () {
        // Stub
    };
    return WebGPURenderer;
}(RenderBackend));
exports.WebGPURenderer = WebGPURenderer;
