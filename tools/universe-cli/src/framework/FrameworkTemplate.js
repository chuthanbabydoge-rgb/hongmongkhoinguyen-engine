"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkTemplate = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var FrameworkTemplate = /** @class */ (function () {
    function FrameworkTemplate() {
    }
    FrameworkTemplate.generate = function (name, type, outputPath) {
        var templateDir = node_path_1.default.join(outputPath, name);
        if (!node_fs_1.default.existsSync(templateDir)) {
            node_fs_1.default.mkdirSync(templateDir, { recursive: true });
        }
        var manifest = {
            name: "@hmk/".concat(name),
            displayName: "".concat(name, " Framework"),
            version: "1.0.0",
            engine: ">=1.0.0",
            type: type,
            author: "HongMongKhoiNguyen",
            entry: "dist/index.js",
            dependencies: {},
            permissions: ["runtime", "workspace", "event", "configuration"]
        };
        node_fs_1.default.writeFileSync(node_path_1.default.join(templateDir, "hmk-framework.json"), JSON.stringify(manifest, null, 2));
        var srcDir = node_path_1.default.join(templateDir, "src");
        if (!node_fs_1.default.existsSync(srcDir)) {
            node_fs_1.default.mkdirSync(srcDir, { recursive: true });
        }
        var indexTs = "export default class ".concat(name, "Framework {\n  async initialize(context: unknown): Promise<void> {\n    console.log('").concat(name, " Framework initialized');\n  }\n\n  async start(context: unknown): Promise<void> {\n    console.log('").concat(name, " Framework started');\n  }\n\n  async stop(context: unknown): Promise<void> {\n    console.log('").concat(name, " Framework stopped');\n  }\n\n  async dispose(): Promise<void> {\n    console.log('").concat(name, " Framework disposed');\n  }\n}\n");
        node_fs_1.default.writeFileSync(node_path_1.default.join(srcDir, "index.ts"), indexTs);
    };
    return FrameworkTemplate;
}());
exports.FrameworkTemplate = FrameworkTemplate;
