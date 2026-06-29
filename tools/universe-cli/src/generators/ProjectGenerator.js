"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectGenerator = exports.ProjectBuilder = void 0;
var node_path_1 = require("node:path");
var node_fs_1 = require("node:fs");
var node_url_1 = require("node:url");
var BaseGenerator_js_1 = require("./base/BaseGenerator.js");
var mkdir_js_1 = require("../filesystem/mkdir.js");
var write_js_1 = require("../filesystem/write.js");
var template_js_1 = require("../core/template.js");
var __filename = (0, node_url_1.fileURLToPath)(import.meta.url);
var __dirname = node_path_1.default.dirname(__filename);
var ProjectBuilder = /** @class */ (function () {
    function ProjectBuilder() {
        this.template = new template_js_1.TemplateEngine();
    }
    ProjectBuilder.prototype.generate = function (name, options, cwd) {
        if (cwd === void 0) { cwd = process.cwd(); }
        var ClassName = name.charAt(0).toUpperCase() + name.slice(1);
        var EntityName = "".concat(ClassName).concat(options.suffix);
        var projectRoot = node_path_1.default.join(cwd, "../../", options.output, "".concat(name, "-").concat(options.suffix.toLowerCase()));
        (0, mkdir_js_1.mkdir)(projectRoot);
        (0, mkdir_js_1.mkdir)(node_path_1.default.join(projectRoot, "src"));
        (0, mkdir_js_1.mkdir)(node_path_1.default.join(projectRoot, "tests"));
        var entityTpl = node_fs_1.default.readFileSync(node_path_1.default.join(__dirname, "../templates/Entity.tpl.ts"), "utf8");
        var indexTpl = node_fs_1.default.readFileSync(node_path_1.default.join(__dirname, "../templates/index.tpl.ts"), "utf8");
        var readmeTpl = node_fs_1.default.readFileSync(node_path_1.default.join(__dirname, "../templates/README.tpl.md"), "utf8");
        var entityContent = this.template.render(entityTpl, {
            ClassName: ClassName,
            EntityName: EntityName,
            ReadmeTitle: options.readmeTitle
        });
        var indexContent = this.template.render(indexTpl, {
            EntityName: EntityName
        });
        var readmeContent = this.template.render(readmeTpl, {
            ClassName: ClassName,
            EntityName: EntityName,
            ReadmeTitle: options.readmeTitle
        });
        (0, write_js_1.write)(node_path_1.default.join(projectRoot, "README.md"), readmeContent);
        (0, write_js_1.write)(node_path_1.default.join(projectRoot, "src", "index.ts"), indexContent);
        (0, write_js_1.write)(node_path_1.default.join(projectRoot, "src", "".concat(EntityName, ".ts")), entityContent);
        console.log("✅ Generated");
    };
    return ProjectBuilder;
}());
exports.ProjectBuilder = ProjectBuilder;
var ProjectGenerator = /** @class */ (function (_super) {
    __extends(ProjectGenerator, _super);
    function ProjectGenerator() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.type = "project";
        _this.builder = new ProjectBuilder();
        return _this;
    }
    ProjectGenerator.prototype.generate = function (name) {
        this.builder.generate(name, {
            output: "projects",
            suffix: "Project",
            readmeTitle: "Project"
        });
    };
    return ProjectGenerator;
}(BaseGenerator_js_1.BaseGenerator));
exports.ProjectGenerator = ProjectGenerator;
