"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderContextManager = void 0;
var RenderContextManager = /** @class */ (function () {
    function RenderContextManager() {
        this.context = {
            frame: { id: 0, index: 0, timestamp: 0, deltaTime: 0, totalTime: 0 },
            camera: null,
            view: null,
            target: null,
            statistics: {
                frameCount: 0,
                drawCalls: 0,
                triangles: 0,
                vertices: 0,
                shaderSwitches: 0,
                materialSwitches: 0,
                textureBindings: 0,
                fps: 0,
                frameTime: 0
            },
            settings: {
                vsync: true,
                msaa: 1,
                hdr: false,
                gamma: 2.2,
                exposure: 1.0,
                bloom: true,
                shadows: true,
                ambientOcclusion: true,
                ssr: false,
                fog: true
            }
        };
    }
    RenderContextManager.prototype.getContext = function () {
        return this.context;
    };
    RenderContextManager.prototype.setCamera = function (camera) {
        this.context.camera = camera;
    };
    RenderContextManager.prototype.setView = function (view) {
        this.context.view = view;
    };
    RenderContextManager.prototype.setTarget = function (target) {
        this.context.target = target;
    };
    RenderContextManager.prototype.updateFrame = function (frame) {
        this.context.frame = frame;
    };
    return RenderContextManager;
}());
exports.RenderContextManager = RenderContextManager;
