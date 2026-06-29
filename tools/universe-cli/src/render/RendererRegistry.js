"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RendererRegistry = void 0;
var RendererRegistry = /** @class */ (function () {
    function RendererRegistry() {
        this.renderers = new Map();
        this.pipelines = new Map();
        this.graphs = new Map();
        this.passes = new Map();
        this.backends = new Map();
        this.currentRendererId = null;
    }
    RendererRegistry.prototype.register = function (renderer) {
        this.renderers.set(renderer.id, renderer);
    };
    RendererRegistry.prototype.registerRenderer = function (renderer) {
        this.renderers.set(renderer.id, renderer);
    };
    RendererRegistry.prototype.unregister = function (rendererId) {
        if (this.currentRendererId === rendererId) {
            this.currentRendererId = null;
        }
        return this.renderers.delete(rendererId);
    };
    RendererRegistry.prototype.unregisterRenderer = function (rendererId) {
        if (this.currentRendererId === rendererId) {
            this.currentRendererId = null;
        }
        return this.renderers.delete(rendererId);
    };
    RendererRegistry.prototype.registerPipeline = function (id, pipeline) {
        this.pipelines.set(id, pipeline);
    };
    RendererRegistry.prototype.registerGraph = function (id, graph) {
        this.graphs.set(id, graph);
    };
    RendererRegistry.prototype.registerPass = function (pass) {
        this.passes.set(pass.id, pass);
    };
    RendererRegistry.prototype.registerBackend = function (backend) {
        this.backends.set(backend.type, backend);
    };
    RendererRegistry.prototype.find = function (rendererId) {
        return this.renderers.get(rendererId);
    };
    RendererRegistry.prototype.findRenderer = function (rendererId) {
        return this.renderers.get(rendererId);
    };
    RendererRegistry.prototype.findPipeline = function (id) {
        return this.pipelines.get(id);
    };
    RendererRegistry.prototype.findGraph = function (id) {
        return this.graphs.get(id);
    };
    RendererRegistry.prototype.findPass = function (passId) {
        return this.passes.get(passId);
    };
    RendererRegistry.prototype.findBackend = function (type) {
        return this.backends.get(type);
    };
    RendererRegistry.prototype.list = function () {
        return Array.from(this.renderers.values());
    };
    RendererRegistry.prototype.listRenderers = function () {
        return Array.from(this.renderers.values());
    };
    RendererRegistry.prototype.listPipelines = function () {
        return Array.from(this.pipelines.values());
    };
    RendererRegistry.prototype.listGraphs = function () {
        return Array.from(this.graphs.values());
    };
    RendererRegistry.prototype.listPasses = function () {
        return Array.from(this.passes.values());
    };
    RendererRegistry.prototype.getCurrent = function () {
        if (this.currentRendererId) {
            return this.renderers.get(this.currentRendererId);
        }
        return undefined;
    };
    RendererRegistry.prototype.getCurrentRenderer = function () {
        if (this.currentRendererId) {
            return this.renderers.get(this.currentRendererId);
        }
        return undefined;
    };
    RendererRegistry.prototype.setCurrent = function (rendererId) {
        if (this.renderers.has(rendererId)) {
            this.currentRendererId = rendererId;
            return true;
        }
        return false;
    };
    RendererRegistry.prototype.setCurrentRenderer = function (rendererId) {
        if (this.renderers.has(rendererId)) {
            this.currentRendererId = rendererId;
            return true;
        }
        return false;
    };
    RendererRegistry.prototype.exists = function (rendererId) {
        return this.renderers.has(rendererId);
    };
    RendererRegistry.prototype.clear = function () {
        this.renderers.clear();
        this.pipelines.clear();
        this.graphs.clear();
        this.passes.clear();
        this.backends.clear();
        this.currentRendererId = null;
    };
    return RendererRegistry;
}());
exports.RendererRegistry = RendererRegistry;
