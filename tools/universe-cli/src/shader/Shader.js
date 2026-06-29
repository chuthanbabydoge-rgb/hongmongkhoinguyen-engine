"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createShaderId = createShaderId;
function createShaderId() {
    return "shader_".concat(Date.now(), "_").concat(Math.random().toString(36).substr(2, 9));
}
