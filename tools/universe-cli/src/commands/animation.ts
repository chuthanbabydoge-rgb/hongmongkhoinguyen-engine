import { Command } from "commander";
import { AnimationSDK, AnimationManager, AnimationFactory, AnimationRegistry, AnimationValidator } from "../animation/index.js";

export const animationCommand = new Command("animation");

animationCommand
  .description("Animation engine management commands");

animationCommand
  .command("init")
  .description("Initialize the animation SDK")
  .action(() => {
    const sdk = AnimationSDK.getInstance();
    sdk.initialize();
    console.log("Animation SDK initialized (v" + sdk.getVersion() + ")");
  });

animationCommand
  .command("shutdown")
  .description("Shutdown the animation SDK")
  .action(() => {
    const sdk = AnimationSDK.getInstance();
    sdk.shutdown();
    console.log("Animation SDK shutdown");
  });

animationCommand
  .command("stats")
  .description("Show animation statistics")
  .action(() => {
    const manager = AnimationManager.getInstance();
    const stats = manager.getStatistics();
    console.log("Animation Statistics:");
    console.log(`  Animations: ${stats.animationCount}`);
    console.log(`  Clips: ${stats.clipCount}`);
    console.log(`  Skeletons: ${stats.skeletonCount}`);
    console.log(`  Avatars: ${stats.avatarCount}`);
    console.log(`  Controllers: ${stats.controllerCount}`);
    console.log(`  Cache Size: ${stats.cacheSize}/${stats.cacheMaxSize}`);
    console.log(`  Loading: ${stats.loadingCount}`);
  });

animationCommand
  .command("create-clip")
  .description("Create a new animation clip")
  .option("-n, --name <name>", "Clip name")
  .option("-d, --duration <duration>", "Clip duration in seconds", "1")
  .option("-f, --framerate <framerate>", "Frame rate", "30")
  .action((options) => {
    const clip = AnimationFactory.createAnimationClip(
      "clip_" + Date.now(),
      options.name || "NewClip",
      parseFloat(options.duration),
      parseInt(options.framerate)
    );
    const registry = AnimationRegistry.getInstance();
    registry.registerClip(clip);
    console.log(`Created animation clip: ${clip.name} (ID: ${clip.id})`);
  });

animationCommand
  .command("create-skeleton")
  .description("Create a new skeleton")
  .option("-n, --name <name>", "Skeleton name")
  .action((options) => {
    const skeleton = AnimationFactory.createSkeleton(options.name || "NewSkeleton");
    const registry = AnimationRegistry.getInstance();
    registry.registerSkeleton(skeleton);
    console.log(`Created skeleton: ${skeleton.getName()}`);
  });

animationCommand
  .command("create-avatar")
  .description("Create a new avatar")
  .option("-t, --type <type>", "Avatar type (humanoid, generic)", "humanoid")
  .action((options) => {
    const avatar = AnimationFactory.createAvatar(options.type === "humanoid" ? "humanoid" as any : "generic" as any);
    const registry = AnimationRegistry.getInstance();
    registry.registerAvatar(avatar);
    console.log(`Created avatar: ${avatar.getName()}`);
  });

animationCommand
  .command("list-clips")
  .description("List all animation clips")
  .action(() => {
    const registry = AnimationRegistry.getInstance();
    const clips = registry.getAllClips();
    console.log(`Animation Clips (${clips.length}):`);
    clips.forEach(clip => {
      console.log(`  - ${clip.name} (ID: ${clip.id}, Duration: ${clip.duration}s)`);
    });
  });

animationCommand
  .command("list-skeletons")
  .description("List all skeletons")
  .action(() => {
    const registry = AnimationRegistry.getInstance();
    const skeletons = registry.getAllSkeletons();
    console.log(`Skeletons (${skeletons.length}):`);
    skeletons.forEach(skeleton => {
      console.log(`  - ${skeleton.getName()} (${skeleton.getBoneCount()} bones)`);
    });
  });

animationCommand
  .command("validate")
  .description("Validate animation assets")
  .action(() => {
    const validator = new AnimationValidator();
    const registry = AnimationRegistry.getInstance();
    
    const clips = registry.getAllClips();
    console.log(`Validating ${clips.length} animation clips...`);
    
    let validCount = 0;
    let errorCount = 0;
    
    clips.forEach(clip => {
      const result = validator.validateClip(clip);
      if (result.isValid) {
        validCount++;
      } else {
        errorCount++;
        console.log(`  Errors in ${clip.name}:`);
        result.errors.forEach(err => {
          console.log(`    - [${err.severity}] ${err.message}`);
        });
      }
    });
    
    console.log(`Validation complete: ${validCount} valid, ${errorCount} with errors`);
  });

animationCommand
  .command("clear-cache")
  .description("Clear animation cache")
  .action(() => {
    const manager = AnimationManager.getInstance();
    manager.clearCache();
    console.log("Animation cache cleared");
  });

animationCommand
  .command("version")
  .description("Show animation SDK version")
  .action(() => {
    const sdk = AnimationSDK.getInstance();
    console.log("Animation SDK v" + sdk.getVersion());
  });
