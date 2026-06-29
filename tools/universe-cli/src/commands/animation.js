"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.animationCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../animation/index.js");
exports.animationCommand = new commander_1.Command("animation");
exports.animationCommand
    .description("Animation engine management commands");
exports.animationCommand
    .command("init")
    .description("Initialize the animation SDK")
    .action(function () {
    var sdk = index_js_1.AnimationSDK.getInstance();
    sdk.initialize();
    console.log("Animation SDK initialized (v" + sdk.getVersion() + ")");
});
exports.animationCommand
    .command("shutdown")
    .description("Shutdown the animation SDK")
    .action(function () {
    var sdk = index_js_1.AnimationSDK.getInstance();
    sdk.shutdown();
    console.log("Animation SDK shutdown");
});
exports.animationCommand
    .command("stats")
    .description("Show animation statistics")
    .action(function () {
    var manager = index_js_1.AnimationManager.getInstance();
    var stats = manager.getStatistics();
    console.log("Animation Statistics:");
    console.log("  Animations: ".concat(stats.animationCount));
    console.log("  Clips: ".concat(stats.clipCount));
    console.log("  Skeletons: ".concat(stats.skeletonCount));
    console.log("  Avatars: ".concat(stats.avatarCount));
    console.log("  Controllers: ".concat(stats.controllerCount));
    console.log("  Cache Size: ".concat(stats.cacheSize, "/").concat(stats.cacheMaxSize));
    console.log("  Loading: ".concat(stats.loadingCount));
});
exports.animationCommand
    .command("create-clip")
    .description("Create a new animation clip")
    .option("-n, --name <name>", "Clip name")
    .option("-d, --duration <duration>", "Clip duration in seconds", "1")
    .option("-f, --framerate <framerate>", "Frame rate", "30")
    .action(function (options) {
    var clip = index_js_1.AnimationFactory.createAnimationClip("clip_" + Date.now(), options.name || "NewClip", parseFloat(options.duration), parseInt(options.framerate));
    var registry = index_js_1.AnimationRegistry.getInstance();
    registry.registerClip(clip);
    console.log("Created animation clip: ".concat(clip.name, " (ID: ").concat(clip.id, ")"));
});
exports.animationCommand
    .command("create-skeleton")
    .description("Create a new skeleton")
    .option("-n, --name <name>", "Skeleton name")
    .action(function (options) {
    var skeleton = index_js_1.AnimationFactory.createSkeleton(options.name || "NewSkeleton");
    var registry = index_js_1.AnimationRegistry.getInstance();
    registry.registerSkeleton(skeleton);
    console.log("Created skeleton: ".concat(skeleton.getName()));
});
exports.animationCommand
    .command("create-avatar")
    .description("Create a new avatar")
    .option("-t, --type <type>", "Avatar type (humanoid, generic)", "humanoid")
    .action(function (options) {
    var avatar = index_js_1.AnimationFactory.createAvatar(options.type === "humanoid" ? "humanoid" : "generic");
    var registry = index_js_1.AnimationRegistry.getInstance();
    registry.registerAvatar(avatar);
    console.log("Created avatar: ".concat(avatar.getName()));
});
exports.animationCommand
    .command("list-clips")
    .description("List all animation clips")
    .action(function () {
    var registry = index_js_1.AnimationRegistry.getInstance();
    var clips = registry.getAllClips();
    console.log("Animation Clips (".concat(clips.length, "):"));
    clips.forEach(function (clip) {
        console.log("  - ".concat(clip.name, " (ID: ").concat(clip.id, ", Duration: ").concat(clip.duration, "s)"));
    });
});
exports.animationCommand
    .command("list-skeletons")
    .description("List all skeletons")
    .action(function () {
    var registry = index_js_1.AnimationRegistry.getInstance();
    var skeletons = registry.getAllSkeletons();
    console.log("Skeletons (".concat(skeletons.length, "):"));
    skeletons.forEach(function (skeleton) {
        console.log("  - ".concat(skeleton.getName(), " (").concat(skeleton.getBoneCount(), " bones)"));
    });
});
exports.animationCommand
    .command("validate")
    .description("Validate animation assets")
    .action(function () {
    var validator = new index_js_1.AnimationValidator();
    var registry = index_js_1.AnimationRegistry.getInstance();
    var clips = registry.getAllClips();
    console.log("Validating ".concat(clips.length, " animation clips..."));
    var validCount = 0;
    var errorCount = 0;
    clips.forEach(function (clip) {
        var result = validator.validateClip(clip);
        if (result.isValid) {
            validCount++;
        }
        else {
            errorCount++;
            console.log("  Errors in ".concat(clip.name, ":"));
            result.errors.forEach(function (err) {
                console.log("    - [".concat(err.severity, "] ").concat(err.message));
            });
        }
    });
    console.log("Validation complete: ".concat(validCount, " valid, ").concat(errorCount, " with errors"));
});
exports.animationCommand
    .command("clear-cache")
    .description("Clear animation cache")
    .action(function () {
    var manager = index_js_1.AnimationManager.getInstance();
    manager.clearCache();
    console.log("Animation cache cleared");
});
exports.animationCommand
    .command("version")
    .description("Show animation SDK version")
    .action(function () {
    var sdk = index_js_1.AnimationSDK.getInstance();
    console.log("Animation SDK v" + sdk.getVersion());
});
