"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RendererCapabilitiesManager = void 0;
var RendererCapabilitiesManager = /** @class */ (function () {
    function RendererCapabilitiesManager() {
        this.capabilities = new Map();
    }
    RendererCapabilitiesManager.prototype.setCapabilities = function (rendererId, capabilities) {
        this.capabilities.set(rendererId, capabilities);
    };
    RendererCapabilitiesManager.prototype.getCapabilities = function (rendererId) {
        return this.capabilities.get(rendererId);
    };
    RendererCapabilitiesManager.prototype.getDefaultCapabilities = function () {
        return {
            supportsCompute: false,
            supportsRayTracing: false,
            supportsMeshShader: false,
            supportsGeometryShader: false,
            supportsTessellation: false,
            supportsInstancing: true,
            supportsMSAA: true,
            supportsHDR: false,
            supportsVR: false,
            supportsXR: false,
            supportsBindless: false
        };
    };
    RendererCapabilitiesManager.prototype.clear = function () {
        this.capabilities.clear();
    };
    return RendererCapabilitiesManager;
}());
exports.RendererCapabilitiesManager = RendererCapabilitiesManager;
