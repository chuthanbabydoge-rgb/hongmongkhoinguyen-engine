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
exports.audioCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../index.js");
exports.audioCommand = new commander_1.Command("audio");
exports.audioCommand
    .description("Audio engine management commands");
exports.audioCommand
    .command("start")
    .description("Start the audio engine")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var sdk;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                sdk = index_js_1.AudioSDK.getInstance();
                return [4 /*yield*/, sdk.initialize()];
            case 1:
                _a.sent();
                console.log("Audio engine started (v" + sdk.getVersion() + ")");
                return [2 /*return*/];
        }
    });
}); });
exports.audioCommand
    .command("stop")
    .description("Stop the audio engine")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var sdk;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                sdk = index_js_1.AudioSDK.getInstance();
                return [4 /*yield*/, sdk.shutdown()];
            case 1:
                _a.sent();
                console.log("Audio engine stopped");
                return [2 /*return*/];
        }
    });
}); });
exports.audioCommand
    .command("pause")
    .description("Pause audio playback")
    .action(function () {
    var manager = index_js_1.AudioManager.getInstance();
    manager.mute();
    console.log("Audio paused");
});
exports.audioCommand
    .command("resume")
    .description("Resume audio playback")
    .action(function () {
    var manager = index_js_1.AudioManager.getInstance();
    manager.unmute();
    console.log("Audio resumed");
});
exports.audioCommand
    .command("list")
    .description("List all audio clips")
    .action(function () {
    var manager = index_js_1.AudioManager.getInstance();
    var registry = manager.getRegistry();
    var clips = registry.getAllClips();
    console.log("Audio Clips (".concat(clips.length, "):"));
    clips.forEach(function (clip) {
        console.log("  - ".concat(clip.name, " (ID: ").concat(clip.id, ", Duration: ").concat(clip.duration, "s)"));
    });
});
exports.audioCommand
    .command("info")
    .description("Show audio engine information")
    .action(function () {
    var sdk = index_js_1.AudioSDK.getInstance();
    var manager = sdk.getManager();
    console.log("Audio Engine Information:");
    console.log("  Version: ".concat(sdk.getVersion()));
    console.log("  Initialized: ".concat(manager.isInitialized()));
    console.log("  Muted: ".concat(manager.isMuted()));
    console.log("  Master Volume: ".concat(manager.getMasterVolume()));
});
exports.audioCommand
    .command("stats")
    .description("Show audio statistics")
    .action(function () {
    var manager = index_js_1.AudioManager.getInstance();
    var stats = manager.getStatistics();
    console.log("Audio Statistics:");
    console.log("  Sources: ".concat(stats.getSourceCount()));
    console.log("  Listeners: ".concat(stats.getListenerCount()));
    console.log("  Play Count: ".concat(stats.getPlayCount()));
    console.log("  Pause Count: ".concat(stats.getPauseCount()));
    console.log("  Stop Count: ".concat(stats.getStopCount()));
    console.log("  Total Play Time: ".concat(stats.getTotalPlayTime(), "s"));
    console.log("  Peak Sources: ".concat(stats.getPeakSourceCount()));
    console.log("  Memory Usage: ".concat(stats.getCurrentMemoryUsage(), " bytes"));
    console.log("  Peak Memory: ".concat(stats.getPeakMemoryUsage(), " bytes"));
});
exports.audioCommand
    .command("validate")
    .description("Validate audio assets")
    .action(function () {
    var manager = index_js_1.AudioManager.getInstance();
    var registry = manager.getRegistry();
    var clips = registry.getAllClips();
    console.log("Validating ".concat(clips.length, " audio clips..."));
    var validCount = 0;
    var errorCount = 0;
    clips.forEach(function (clip) {
        if (clip.id && clip.duration > 0) {
            validCount++;
        }
        else {
            errorCount++;
            console.log("  Errors in ".concat(clip.name));
        }
    });
    console.log("Validation complete: ".concat(validCount, " valid, ").concat(errorCount, " with errors"));
});
exports.audioCommand
    .command("play")
    .description("Play an audio clip")
    .option("-c, --clip <clipId>", "Clip ID to play")
    .option("-s, --source <sourceId>", "Source ID to use")
    .action(function (options) {
    var manager = index_js_1.AudioManager.getInstance();
    var success = manager.playClip(options.clip || "", options.source || "");
    if (success) {
        console.log("Playing clip");
    }
    else {
        console.log("Failed to play clip");
    }
});
exports.audioCommand
    .command("mixer")
    .description("Show mixer information")
    .action(function () {
    var manager = index_js_1.AudioManager.getInstance();
    var mixer = manager.getMixer();
    console.log("Audio Mixer:");
    console.log("  Name: ".concat(mixer.name));
    console.log("  Master Volume: ".concat(mixer.getMasterVolume()));
    console.log("  Muted: ".concat(mixer.isMuted()));
    console.log("  Buses: ".concat(mixer.getAllBuses().length));
    mixer.getAllBuses().forEach(function (bus) {
        console.log("    - ".concat(bus.name, ": Volume ").concat(bus.getVolume(), ", Muted: ").concat(bus.isMuted()));
    });
});
exports.audioCommand
    .command("effects")
    .description("List audio effects")
    .action(function () {
    var manager = index_js_1.AudioManager.getInstance();
    var mixer = manager.getMixer();
    var buses = mixer.getAllBuses();
    console.log("Audio Effects:");
    buses.forEach(function (bus) {
        var effects = bus.getEffects();
        if (effects.length > 0) {
            console.log("  ".concat(bus.name, ":"));
            effects.forEach(function (effect) {
                console.log("    - ".concat(effect.type, ": Enabled ").concat(effect.isEnabled()));
            });
        }
    });
});
exports.audioCommand
    .command("cache")
    .description("Show audio cache information")
    .action(function () {
    var manager = index_js_1.AudioManager.getInstance();
    var registry = manager.getRegistry();
    var stats = registry.getStatistics();
    console.log("Audio Cache:");
    console.log("  Clips: ".concat(stats.clipCount));
    console.log("  Sources: ".concat(stats.sourceCount));
    console.log("  Listeners: ".concat(stats.listenerCount));
    console.log("  Mixers: ".concat(stats.mixerCount));
});
exports.audioCommand
    .command("devices")
    .description("List audio devices")
    .action(function () {
    console.log("Audio Devices:");
    console.log("  (Device enumeration not implemented)");
});
exports.audioCommand
    .command("backend")
    .description("Show audio backend information")
    .action(function () {
    console.log("Audio Backend:");
    console.log("  (Backend information not implemented)");
});
exports.audioCommand
    .command("version")
    .description("Show audio SDK version")
    .action(function () {
    var sdk = index_js_1.AudioSDK.getInstance();
    console.log("Audio SDK v" + sdk.getVersion());
});
