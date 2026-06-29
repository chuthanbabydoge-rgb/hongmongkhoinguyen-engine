"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RenderAttachmentManager = void 0;
var RenderAttachmentManager = /** @class */ (function () {
    function RenderAttachmentManager() {
        this.attachments = new Map();
    }
    RenderAttachmentManager.prototype.createAttachment = function (id, type, format) {
        var attachment = {
            id: id,
            type: type,
            format: format,
            loadAction: "Clear",
            storeAction: "Store",
            clearValue: { r: 0, g: 0, b: 0, a: 1 }
        };
        this.attachments.set(id, attachment);
        return attachment;
    };
    RenderAttachmentManager.prototype.getAttachment = function (id) {
        return this.attachments.get(id);
    };
    RenderAttachmentManager.prototype.removeAttachment = function (id) {
        return this.attachments.delete(id);
    };
    RenderAttachmentManager.prototype.listAttachments = function () {
        return Array.from(this.attachments.values());
    };
    return RenderAttachmentManager;
}());
exports.RenderAttachmentManager = RenderAttachmentManager;
