"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTextureId = createTextureId;
function createTextureId() {
    return "texture_".concat(Date.now(), "_").concat(Math.random().toString(36).substr(2, 9));
}
