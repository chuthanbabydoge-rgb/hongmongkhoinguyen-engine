"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginTemplate = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var PluginTemplate = /** @class */ (function () {
    function PluginTemplate() {
    }
    PluginTemplate.generate = function (pluginName, options) {
        var _a, _b, _c;
        var manifest = {
            name: pluginName,
            version: "1.0.0",
            displayName: pluginName,
            description: (_a = options.description) !== null && _a !== void 0 ? _a : "A HongMongKhoiNguyen plugin",
            author: (_b = options.author) !== null && _b !== void 0 ? _b : "Your Name",
            engine: ">=1.0.0",
            permissions: ["event", "workspace"],
            main: "dist/index.js",
            dependencies: {}
        };
        var indexJs = "\nimport { PluginAPI, PluginContext } from \"@hongmongkhoinguyen/plugin-sdk\";\n\nexport default class MyPlugin implements PluginAPI {\n  async activate(context: PluginContext): Promise<void> {\n    context.logger.info(\"Plugin activated\");\n    \n    // Register commands\n    context.sdk.registerCommand({\n      name: \"my-command\",\n      description: \"My custom command\",\n      handler: async (args) => {\n        context.logger.info(\"Command executed\");\n      }\n    });\n  }\n\n  async deactivate(context: PluginContext): Promise<void> {\n    context.logger.info(\"Plugin deactivated\");\n  }\n\n  async dispose(): Promise<void> {\n    // Cleanup\n  }\n}\n".trim();
        var packageJson = {
            name: pluginName,
            version: "1.0.0",
            description: (_c = options.description) !== null && _c !== void 0 ? _c : "A HongMongKhoiNguyen plugin",
            main: "dist/index.js",
            types: "dist/index.d.ts",
            scripts: {
                build: "tsc",
                dev: "tsc --watch"
            },
            dependencies: {
                "@hongmongkhoinguyen/plugin-sdk": "^1.0.0"
            },
            devDependencies: {
                typescript: "^5.0.0"
            }
        };
        var tsConfig = {
            compilerOptions: {
                target: "ES2020",
                module: "commonjs",
                lib: ["ES2020"],
                outDir: "./dist",
                rootDir: "./src",
                strict: true,
                esModuleInterop: true,
                skipLibCheck: true,
                forceConsistentCasingInFileNames: true,
                declaration: true,
                declarationMap: true,
                sourceMap: true
            },
            include: ["src/**/*"],
            exclude: ["node_modules", "dist"]
        };
        return JSON.stringify({
            "hmk-plugin.json": manifest,
            "src/index.ts": indexJs,
            "package.json": packageJson,
            "tsconfig.json": tsConfig
        }, null, 2);
    };
    PluginTemplate.create = function (pluginName, targetPath, options) {
        var template = this.generate(pluginName, options);
        var files = JSON.parse(template);
        for (var _i = 0, _a = Object.entries(files); _i < _a.length; _i++) {
            var _b = _a[_i], filePath = _b[0], content = _b[1];
            var fullPath = node_path_1.default.join(targetPath, filePath);
            var dir = node_path_1.default.dirname(fullPath);
            if (!node_fs_1.default.existsSync(dir)) {
                node_fs_1.default.mkdirSync(dir, { recursive: true });
            }
            node_fs_1.default.writeFileSync(fullPath, typeof content === "string" ? content : JSON.stringify(content, null, 2), "utf8");
        }
    };
    return PluginTemplate;
}());
exports.PluginTemplate = PluginTemplate;
