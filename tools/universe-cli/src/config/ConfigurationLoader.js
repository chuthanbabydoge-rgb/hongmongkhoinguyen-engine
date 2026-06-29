"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigurationLoader = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var ConfigurationLoader = /** @class */ (function () {
    function ConfigurationLoader() {
    }
    ConfigurationLoader.prototype.loadJson = function (filePath) {
        if (!node_fs_1.default.existsSync(filePath)) {
            return {};
        }
        try {
            var raw = node_fs_1.default.readFileSync(filePath, "utf8");
            return JSON.parse(raw);
        }
        catch (error) {
            throw new Error("Failed to load config from ".concat(filePath, ": ").concat(error.message));
        }
    };
    ConfigurationLoader.prototype.loadEnv = function (filePath) {
        if (!node_fs_1.default.existsSync(filePath)) {
            return {};
        }
        try {
            var raw = node_fs_1.default.readFileSync(filePath, "utf8");
            var data_1 = {};
            raw.split("\n").forEach(function (line) {
                var trimmed = line.trim();
                if (trimmed && !trimmed.startsWith("#")) {
                    var _a = trimmed.split("="), key = _a[0], valueParts = _a.slice(1);
                    var value = valueParts.join("=").replace(/^["']|["']$/g, "");
                    data_1[key] = value;
                }
            });
            return data_1;
        }
        catch (error) {
            throw new Error("Failed to load env from ".concat(filePath, ": ").concat(error.message));
        }
    };
    ConfigurationLoader.prototype.loadConfigFiles = function (root, scope, environment) {
        var merged = {};
        var configFiles = [
            "hongmeng.config.json",
            ".env",
            ".env.".concat(environment !== null && environment !== void 0 ? environment : "development")
        ];
        for (var _i = 0, configFiles_1 = configFiles; _i < configFiles_1.length; _i++) {
            var file = configFiles_1[_i];
            var filePath = node_path_1.default.join(root, file);
            if (file.endsWith(".json")) {
                Object.assign(merged, this.loadJson(filePath));
            }
            else if (file.startsWith(".env")) {
                Object.assign(merged, this.loadEnv(filePath));
            }
        }
        return merged;
    };
    ConfigurationLoader.prototype.saveJson = function (filePath, data) {
        try {
            var dir = node_path_1.default.dirname(filePath);
            if (!node_fs_1.default.existsSync(dir)) {
                node_fs_1.default.mkdirSync(dir, { recursive: true });
            }
            node_fs_1.default.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
        }
        catch (error) {
            throw new Error("Failed to save config to ".concat(filePath, ": ").concat(error.message));
        }
    };
    return ConfigurationLoader;
}());
exports.ConfigurationLoader = ConfigurationLoader;
