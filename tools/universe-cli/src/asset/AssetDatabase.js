"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetDatabase = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var AssetDatabase = /** @class */ (function () {
    function AssetDatabase(dbPath) {
        this.entries = new Map();
        this.dbPath = dbPath;
        this.load();
    }
    AssetDatabase.prototype.add = function (entry) {
        this.entries.set(entry.id, entry);
        this.save();
    };
    AssetDatabase.prototype.remove = function (id) {
        this.entries.delete(id);
        this.save();
    };
    AssetDatabase.prototype.update = function (id, metadata) {
        var entry = this.entries.get(id);
        if (entry) {
            entry.metadata = metadata;
            this.save();
        }
    };
    AssetDatabase.prototype.find = function (id) {
        return this.entries.get(id);
    };
    AssetDatabase.prototype.query = function (predicate) {
        return Array.from(this.entries.values()).filter(predicate);
    };
    AssetDatabase.prototype.save = function () {
        var data = Array.from(this.entries.values());
        node_fs_1.default.mkdirSync(node_path_1.default.dirname(this.dbPath), { recursive: true });
        node_fs_1.default.writeFileSync(this.dbPath, JSON.stringify(data, null, 2));
    };
    AssetDatabase.prototype.load = function () {
        if (node_fs_1.default.existsSync(this.dbPath)) {
            var content = node_fs_1.default.readFileSync(this.dbPath, "utf8");
            var data = JSON.parse(content);
            for (var _i = 0, data_1 = data; _i < data_1.length; _i++) {
                var entry = data_1[_i];
                this.entries.set(entry.id, entry);
            }
        }
    };
    AssetDatabase.prototype.rebuild = function () {
        this.entries.clear();
        this.save();
    };
    return AssetDatabase;
}());
exports.AssetDatabase = AssetDatabase;
