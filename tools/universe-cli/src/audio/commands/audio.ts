import { Command } from "commander";
import { AudioSDK, AudioManager, AudioFactory } from "../index.js";

export const audioCommand = new Command("audio");

audioCommand
  .description("Audio engine management commands");

audioCommand
  .command("start")
  .description("Start the audio engine")
  .action(async () => {
    const sdk = AudioSDK.getInstance();
    await sdk.initialize();
    console.log("Audio engine started (v" + sdk.getVersion() + ")");
  });

audioCommand
  .command("stop")
  .description("Stop the audio engine")
  .action(async () => {
    const sdk = AudioSDK.getInstance();
    await sdk.shutdown();
    console.log("Audio engine stopped");
  });

audioCommand
  .command("pause")
  .description("Pause audio playback")
  .action(() => {
    const manager = AudioManager.getInstance();
    manager.mute();
    console.log("Audio paused");
  });

audioCommand
  .command("resume")
  .description("Resume audio playback")
  .action(() => {
    const manager = AudioManager.getInstance();
    manager.unmute();
    console.log("Audio resumed");
  });

audioCommand
  .command("list")
  .description("List all audio clips")
  .action(() => {
    const manager = AudioManager.getInstance();
    const registry = manager.getRegistry();
    const clips = registry.getAllClips();
    console.log(`Audio Clips (${clips.length}):`);
    clips.forEach((clip: any) => {
      console.log(`  - ${clip.name} (ID: ${clip.id}, Duration: ${clip.duration}s)`);
    });
  });

audioCommand
  .command("info")
  .description("Show audio engine information")
  .action(() => {
    const sdk = AudioSDK.getInstance();
    const manager = sdk.getManager();
    console.log("Audio Engine Information:");
    console.log(`  Version: ${sdk.getVersion()}`);
    console.log(`  Initialized: ${manager.isInitialized()}`);
    console.log(`  Muted: ${manager.isMuted()}`);
    console.log(`  Master Volume: ${manager.getMasterVolume()}`);
  });

audioCommand
  .command("stats")
  .description("Show audio statistics")
  .action(() => {
    const manager = AudioManager.getInstance();
    const stats = manager.getStatistics();
    console.log("Audio Statistics:");
    console.log(`  Sources: ${stats.getSourceCount()}`);
    console.log(`  Listeners: ${stats.getListenerCount()}`);
    console.log(`  Play Count: ${stats.getPlayCount()}`);
    console.log(`  Pause Count: ${stats.getPauseCount()}`);
    console.log(`  Stop Count: ${stats.getStopCount()}`);
    console.log(`  Total Play Time: ${stats.getTotalPlayTime()}s`);
    console.log(`  Peak Sources: ${stats.getPeakSourceCount()}`);
    console.log(`  Memory Usage: ${stats.getCurrentMemoryUsage()} bytes`);
    console.log(`  Peak Memory: ${stats.getPeakMemoryUsage()} bytes`);
  });

audioCommand
  .command("validate")
  .description("Validate audio assets")
  .action(() => {
    const manager = AudioManager.getInstance();
    const registry = manager.getRegistry();
    const clips = registry.getAllClips();
    
    console.log(`Validating ${clips.length} audio clips...`);
    
    let validCount = 0;
    let errorCount = 0;
    
    clips.forEach(clip => {
      if (clip.id && clip.duration > 0) {
        validCount++;
      } else {
        errorCount++;
        console.log(`  Errors in ${clip.name}`);
      }
    });
    
    console.log(`Validation complete: ${validCount} valid, ${errorCount} with errors`);
  });

audioCommand
  .command("play")
  .description("Play an audio clip")
  .option("-c, --clip <clipId>", "Clip ID to play")
  .option("-s, --source <sourceId>", "Source ID to use")
  .action((options) => {
    const manager = AudioManager.getInstance();
    const success = manager.playClip(options.clip || "", options.source || "");
    if (success) {
      console.log("Playing clip");
    } else {
      console.log("Failed to play clip");
    }
  });

audioCommand
  .command("mixer")
  .description("Show mixer information")
  .action(() => {
    const manager = AudioManager.getInstance();
    const mixer = manager.getMixer();
    console.log("Audio Mixer:");
    console.log(`  Name: ${mixer.name}`);
    console.log(`  Master Volume: ${mixer.getMasterVolume()}`);
    console.log(`  Muted: ${mixer.isMuted()}`);
    console.log(`  Buses: ${mixer.getAllBuses().length}`);
    mixer.getAllBuses().forEach((bus: any) => {
      console.log(`    - ${bus.name}: Volume ${bus.getVolume()}, Muted: ${bus.isMuted()}`);
    });
  });

audioCommand
  .command("effects")
  .description("List audio effects")
  .action(() => {
    const manager = AudioManager.getInstance();
    const mixer = manager.getMixer();
    const buses = mixer.getAllBuses();
    console.log("Audio Effects:");
    buses.forEach((bus: any) => {
      const effects = bus.getEffects();
      if (effects.length > 0) {
        console.log(`  ${bus.name}:`);
        effects.forEach((effect: any) => {
          console.log(`    - ${effect.type}: Enabled ${effect.isEnabled()}`);
        });
      }
    });
  });

audioCommand
  .command("cache")
  .description("Show audio cache information")
  .action(() => {
    const manager = AudioManager.getInstance();
    const registry = manager.getRegistry();
    const stats = registry.getStatistics();
    console.log("Audio Cache:");
    console.log(`  Clips: ${stats.clipCount}`);
    console.log(`  Sources: ${stats.sourceCount}`);
    console.log(`  Listeners: ${stats.listenerCount}`);
    console.log(`  Mixers: ${stats.mixerCount}`);
  });

audioCommand
  .command("devices")
  .description("List audio devices")
  .action(() => {
    console.log("Audio Devices:");
    console.log("  (Device enumeration not implemented)");
  });

audioCommand
  .command("backend")
  .description("Show audio backend information")
  .action(() => {
    console.log("Audio Backend:");
    console.log("  (Backend information not implemented)");
  });

audioCommand
  .command("version")
  .description("Show audio SDK version")
  .action(() => {
    const sdk = AudioSDK.getInstance();
    console.log("Audio SDK v" + sdk.getVersion());
  });
