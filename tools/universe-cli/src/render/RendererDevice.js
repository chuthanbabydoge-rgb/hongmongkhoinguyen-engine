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
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRendererDevice = createRendererDevice;
function createRendererDevice(backend) {
    var baseDevice = {
        rendererName: backend.name,
        vendor: "Unknown",
        driver: "Unknown",
        apiVersion: "1.0.0",
        gpuName: "Unknown GPU",
        gpuVendor: "Unknown",
        vram: 0,
        maxTextureSize: 4096,
        maxRenderTargets: 8,
        maxUniformBuffers: 16,
        maxComputeUnits: 0
    };
    switch (backend.type) {
        case "OpenGL":
            return __assign(__assign({}, baseDevice), { vendor: "Khronos Group", driver: "OpenGL Driver", apiVersion: "4.6" });
        case "Vulkan":
            return __assign(__assign({}, baseDevice), { vendor: "Khronos Group", driver: "Vulkan Driver", apiVersion: "1.3" });
        case "DirectX12":
            return __assign(__assign({}, baseDevice), { vendor: "Microsoft", driver: "DirectX 12 Driver", apiVersion: "12.0" });
        case "Metal":
            return __assign(__assign({}, baseDevice), { vendor: "Apple", driver: "Metal Driver", apiVersion: "2.4" });
        case "WebGPU":
            return __assign(__assign({}, baseDevice), { vendor: "W3C", driver: "WebGPU Driver", apiVersion: "1.0" });
        default:
            return baseDevice;
    }
}
