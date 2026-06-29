"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RendererFactory = void 0;
var Renderer_js_1 = require("./Renderer.js");
var RenderBackend_js_1 = require("./RenderBackend.js");
var RenderPipeline_js_1 = require("./RenderPipeline.js");
var RenderGraph_js_1 = require("./RenderGraph.js");
var RenderCommandBuffer_js_1 = require("./RenderCommandBuffer.js");
var RendererFactory = /** @class */ (function () {
    function RendererFactory() {
    }
    RendererFactory.prototype.createRenderer = function (backendType) {
        var backend;
        switch (backendType) {
            case "Null":
                backend = new RenderBackend_js_1.NullRenderer();
                break;
            case "OpenGL":
                backend = new RenderBackend_js_1.OpenGLRenderer();
                break;
            case "Vulkan":
                backend = new RenderBackend_js_1.VulkanRenderer();
                break;
            case "DirectX12":
                backend = new RenderBackend_js_1.DirectX12Renderer();
                break;
            case "Metal":
                backend = new RenderBackend_js_1.MetalRenderer();
                break;
            case "WebGPU":
                backend = new RenderBackend_js_1.WebGPURenderer();
                break;
            default:
                return null;
        }
        return new Renderer_js_1.BaseRenderer((0, Renderer_js_1.createRendererId)(), backend);
    };
    RendererFactory.prototype.create = function (type) {
        return this.createRenderer(type);
    };
    RendererFactory.prototype.createPipeline = function () {
        return new RenderPipeline_js_1.RenderPipeline();
    };
    RendererFactory.prototype.createGraph = function () {
        return new RenderGraph_js_1.RenderGraph();
    };
    RendererFactory.prototype.createCommandBuffer = function () {
        return new RenderCommandBuffer_js_1.RenderCommandBuffer();
    };
    RendererFactory.prototype.destroy = function (renderer) {
        renderer.shutdown();
    };
    RendererFactory.prototype.getDefaultBackendType = function () {
        return "Null";
    };
    return RendererFactory;
}());
exports.RendererFactory = RendererFactory;
