"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandFactory = void 0;
var CommandFactory = /** @class */ (function () {
    function CommandFactory() {
    }
    CommandFactory.setPipeline = function (pipelineId) {
        return { type: "SetPipeline", data: { pipelineId: pipelineId } };
    };
    CommandFactory.setShader = function (shaderId) {
        return { type: "SetShader", data: { shaderId: shaderId } };
    };
    CommandFactory.setMaterial = function (materialId) {
        return { type: "SetMaterial", data: { materialId: materialId } };
    };
    CommandFactory.setTexture = function (slot, textureId) {
        return { type: "SetTexture", data: { slot: slot, textureId: textureId } };
    };
    CommandFactory.setBuffer = function (slot, bufferId) {
        return { type: "SetBuffer", data: { slot: slot, bufferId: bufferId } };
    };
    CommandFactory.setRenderTarget = function (targetId) {
        return { type: "SetRenderTarget", data: { targetId: targetId } };
    };
    CommandFactory.setViewport = function (x, y, width, height) {
        return { type: "SetViewport", data: { x: x, y: y, width: width, height: height } };
    };
    CommandFactory.setScissor = function (x, y, width, height) {
        return { type: "SetScissor", data: { x: x, y: y, width: width, height: height } };
    };
    CommandFactory.draw = function (vertexCount, instanceCount) {
        if (instanceCount === void 0) { instanceCount = 1; }
        return { type: "Draw", data: { vertexCount: vertexCount, instanceCount: instanceCount } };
    };
    CommandFactory.drawIndexed = function (indexCount, instanceCount) {
        if (instanceCount === void 0) { instanceCount = 1; }
        return { type: "DrawIndexed", data: { indexCount: indexCount, instanceCount: instanceCount } };
    };
    CommandFactory.dispatch = function (x, y, z) {
        return { type: "Dispatch", data: { x: x, y: y, z: z } };
    };
    CommandFactory.copy = function (src, dst) {
        return { type: "Copy", data: { src: src, dst: dst } };
    };
    CommandFactory.blit = function (src, dst) {
        return { type: "Blit", data: { src: src, dst: dst } };
    };
    CommandFactory.present = function () {
        return { type: "Present", data: {} };
    };
    return CommandFactory;
}());
exports.CommandFactory = CommandFactory;
