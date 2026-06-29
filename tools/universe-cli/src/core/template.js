"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateEngine = void 0;
var TemplateEngine = /** @class */ (function () {
    function TemplateEngine() {
    }
    TemplateEngine.prototype.render = function (template, data) {
        var result = template;
        for (var key in data) {
            result = result.replaceAll("{{".concat(key, "}}"), data[key]);
        }
        return result;
    };
    return TemplateEngine;
}());
exports.TemplateEngine = TemplateEngine;
