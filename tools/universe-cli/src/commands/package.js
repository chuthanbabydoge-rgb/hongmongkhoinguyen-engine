"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.packageCommand = void 0;
var commander_1 = require("commander");
var PackageManager_js_1 = require("../package/PackageManager.js");
exports.packageCommand = new commander_1.Command("package")
    .description("Package management commands");
exports.packageCommand
    .command("install")
    .description("Install a package")
    .argument("<package>")
    .option("-v, --version <version>", "Package version")
    .action(function (packageName, options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = PackageManager_js_1.PackageManager.getInstance();
                return [4 /*yield*/, manager.install(packageName, options.version)];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
exports.packageCommand
    .command("remove")
    .description("Remove a package")
    .argument("<package>")
    .action(function (packageName) { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = PackageManager_js_1.PackageManager.getInstance();
                return [4 /*yield*/, manager.remove(packageName)];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
exports.packageCommand
    .command("update")
    .description("Update a package")
    .argument("<package>")
    .action(function (packageName) { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = PackageManager_js_1.PackageManager.getInstance();
                return [4 /*yield*/, manager.update(packageName)];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
exports.packageCommand
    .command("list")
    .description("List installed packages")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager, packages;
    return __generator(this, function (_a) {
        manager = PackageManager_js_1.PackageManager.getInstance();
        packages = manager.list();
        console.log("Installed packages:");
        packages.forEach(function (pkg) {
            console.log("- ".concat(pkg.name, "@").concat(pkg.version));
        });
        return [2 /*return*/];
    });
}); });
exports.packageCommand
    .command("search")
    .description("Search for packages")
    .argument("<keyword>")
    .action(function (keyword) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, packages;
    return __generator(this, function (_a) {
        manager = PackageManager_js_1.PackageManager.getInstance();
        packages = manager.search(keyword);
        console.log("Search results for \"".concat(keyword, "\":"));
        packages.forEach(function (pkg) {
            var _a;
            console.log("- ".concat(pkg.name, "@").concat(pkg.version, " - ").concat((_a = pkg.description) !== null && _a !== void 0 ? _a : "No description"));
        });
        return [2 /*return*/];
    });
}); });
exports.packageCommand
    .command("publish")
    .description("Publish a package")
    .option("-m, --manifest <path>", "Path to hmk-package.json", "hmk-package.json")
    .option("-t, --tarball <path>", "Path to package tarball")
    .action(function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                manager = PackageManager_js_1.PackageManager.getInstance();
                return [4 /*yield*/, manager.publish(options.manifest, (_a = options.tarball) !== null && _a !== void 0 ? _a : "package.tar.gz")];
            case 1:
                _b.sent();
                return [2 /*return*/];
        }
    });
}); });
var cacheCommand = new commander_1.Command("cache").description("Cache management");
cacheCommand
    .command("clean")
    .description("Clean package cache")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        manager = PackageManager_js_1.PackageManager.getInstance();
        manager.cleanCache();
        return [2 /*return*/];
    });
}); });
exports.packageCommand.addCommand(cacheCommand);
exports.packageCommand
    .command("info")
    .description("Show package information")
    .argument("<package>")
    .action(function (packageName) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, pkg;
    return __generator(this, function (_a) {
        manager = PackageManager_js_1.PackageManager.getInstance();
        pkg = manager.info(packageName);
        if (pkg) {
            console.log(JSON.stringify(pkg, null, 2));
        }
        else {
            console.log("Package not found: ".concat(packageName));
        }
        return [2 /*return*/];
    });
}); });
exports.packageCommand
    .command("validate")
    .description("Validate package manifest")
    .option("-m, --manifest <path>", "Path to hmk-package.json", "hmk-package.json")
    .action(function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, result;
    return __generator(this, function (_a) {
        manager = PackageManager_js_1.PackageManager.getInstance();
        result = manager.validate(options.manifest);
        console.log(JSON.stringify(result, null, 2));
        return [2 /*return*/];
    });
}); });
