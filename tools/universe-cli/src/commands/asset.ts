import { Command } from "commander";
import { AssetManager } from "../asset/AssetManager.js";

export const assetCommand = new Command("asset")
  .description("Asset management commands");

assetCommand
  .command("import")
  .description("Import an asset")
  .argument("<file>")
  .option("-o, --output <outputPath>", "Output directory")
  .action(async (file: string, options: { output?: string }) => {
    const manager = await AssetManager.getInstance();
    const outputPath = options.output ?? process.cwd();
    const success = await manager.import(file, outputPath);
    if (success) {
      console.log(`Asset imported: ${file}`);
    } else {
      console.log("Failed to import asset");
    }
  });

assetCommand
  .command("export")
  .description("Export an asset")
  .argument("<asset>")
  .argument("<outputPath>")
  .action(async (asset: string, outputPath: string) => {
    const manager = await AssetManager.getInstance();
    const success = await manager.export(asset, outputPath);
    if (success) {
      console.log("Asset exported successfully");
    } else {
      console.log("Failed to export asset");
    }
  });

assetCommand
  .command("build")
  .description("Build all assets")
  .action(async () => {
    const manager = await AssetManager.getInstance();
    const success = await manager.build();
    if (success) {
      console.log("Assets built successfully");
    } else {
      console.log("Failed to build assets");
    }
  });

assetCommand
  .command("clean")
  .description("Clean build artifacts")
  .action(async () => {
    const manager = await AssetManager.getInstance();
    const success = await manager.clean();
    if (success) {
      console.log("Build artifacts cleaned successfully");
    } else {
      console.log("Failed to clean build artifacts");
    }
  });

assetCommand
  .command("list")
  .description("List all assets")
  .action(async () => {
    const manager = await AssetManager.getInstance();
    const assets = manager.list();
    console.log("Assets:");
    assets.forEach((asset) => {
      console.log(`- ${asset.id} - ${asset.name} (${asset.type})`);
    });
  });

assetCommand
  .command("info")
  .description("Show asset information")
  .argument("<asset>")
  .action(async (asset: string) => {
    const manager = await AssetManager.getInstance();
    const info = manager.info(asset);
    if (info) {
      console.log(`id: ${info.id}`);
      console.log(`name: ${info.name}`);
      console.log(`type: ${info.type}`);
      console.log(`version: ${info.version}`);
      console.log(`author: ${info.author}`);
      console.log(`source: ${info.source}`);
      console.log(`output: ${info.output}`);
    } else {
      console.log("Asset not found");
    }
  });

assetCommand
  .command("validate")
  .description("Validate an asset")
  .argument("<asset>")
  .action(async (asset: string) => {
    const manager = await AssetManager.getInstance();
    const valid = await manager.validate(asset);
    if (valid) {
      console.log("Asset validation: PASS");
    } else {
      console.log("Asset validation: FAIL");
    }
  });

assetCommand
  .command("bundle")
  .description("Create an asset bundle")
  .argument("<bundleName>")
  .option("-o, --output <outputPath>", "Output directory")
  .action(async (bundleName: string, options: { output?: string }) => {
    const manager = await AssetManager.getInstance();
    const outputPath = options.output ?? process.cwd();
    const success = await manager.bundle(bundleName, outputPath);
    if (success) {
      console.log(`Bundle created: ${bundleName}`);
    } else {
      console.log("Failed to create bundle");
    }
  });

const cacheCommand = new Command("cache").description("Cache management");
cacheCommand
  .command("clean")
  .description("Clean asset cache")
  .action(async () => {
    const manager = await AssetManager.getInstance();
    await manager.cacheClean();
    console.log("Cache cleaned successfully");
  });
assetCommand.addCommand(cacheCommand);

const databaseCommand = new Command("database").description("Database management");
databaseCommand
  .command("rebuild")
  .description("Rebuild asset database")
  .action(async () => {
    const manager = await AssetManager.getInstance();
    await manager.databaseRebuild();
    console.log("Database rebuilt successfully");
  });
assetCommand.addCommand(databaseCommand);

