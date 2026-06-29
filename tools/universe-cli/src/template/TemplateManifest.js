"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateManifestParser = void 0;
var node_fs_1 = require("node:fs");
var TemplateManifestParser = /** @class */ (function () {
    function TemplateManifestParser() {
    }
    TemplateManifestParser.parse = function (filePath) {
        try {
            var content = node_fs_1.default.readFileSync(filePath, "utf8");
            return JSON.parse(content);
        }
        catch (error) {
            console.error("Failed to parse template manifest: ".concat(error.message));
            return null;
        }
    };
    TemplateManifestParser.stringify = function (manifest) {
        return JSON.stringify(manifest, null, 2);
    };
    return TemplateManifestParser;
}());
exports.TemplateManifestParser = TemplateManifestParser;
