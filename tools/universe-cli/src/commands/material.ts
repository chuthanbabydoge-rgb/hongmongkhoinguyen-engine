import { Command } from "commander";
import { MaterialManager, MaterialEvents, createPBRMaterial, generateBatchingKey, MaterialPropertyBlock, MaterialCache } from "../material/index.js";

export const materialCommand = new Command("material");

materialCommand
  .description("Material management commands");

materialCommand
  .command("create")
  .description("Create a new material")
  .argument("<name>", "Material name")
  .argument("<type>", "Material type (Lit, Unlit, PBR, Phong, Blinn, Toon, Transparent, Masked, Terrain, Water, Skybox, UI, Particle, PostProcess, Custom)")
  .action((name, type) => {
    const manager = MaterialManager.getInstance();
    const material = manager.create(name, type as any);
    if (material) {
      console.log(`Material created: ${material.id}`);
    } else {
      console.log("Failed to create material");
    }
  });

materialCommand
  .command("pbr")
  .description("Create a PBR material")
  .argument("<name>", "Material name")
  .argument("<shader>", "Shader name")
  .option("--baseColor <color>", "Base color (r,g,b,a)", "1,1,1,1")
  .option("--metallic <value>", "Metallic value", "0")
  .option("--roughness <value>", "Roughness value", "0.5")
  .action((name, shader, options) => {
    const baseColor = options.baseColor.split(",").map(Number) as [number, number, number, number];
    const material = createPBRMaterial(name, shader, baseColor, parseFloat(options.metallic), parseFloat(options.roughness));
    console.log(`PBR Material created: ${material.id}`);
    console.log(`  Batching Key: ${material.batchingKey}`);
  });

materialCommand
  .command("batching-key")
  .description("Generate batching key for a material")
  .argument("<id>", "Material ID")
  .action((id) => {
    const manager = MaterialManager.getInstance();
    const material = manager.find(id);
    if (material) {
      const key = generateBatchingKey(material);
      console.log(`Batching Key: ${key}`);
    } else {
      console.log("Material not found");
    }
  });

materialCommand
  .command("property-block")
  .description("Property block operations")
  .argument("<action>", "Action (create, set, get)")
  .action((action) => {
    const block = new MaterialPropertyBlock();
    if (action === "create") {
      console.log("Property block created");
    } else if (action === "set") {
      block.setProperty("test", "float", 1.0);
      console.log("Property set");
    } else if (action === "get") {
      const prop = block.getProperty("test");
      console.log(`Property: ${JSON.stringify(prop)}`);
    }
  });

materialCommand
  .command("cache")
  .description("Material cache operations")
  .argument("<action>", "Action (stats, clear)")
  .action((action) => {
    const cache = new MaterialCache();
    if (action === "stats") {
      const stats = cache.getStatistics();
      console.log(`Cache Size: ${stats.size}`);
      console.log(`Total Access: ${stats.totalAccess}`);
    } else if (action === "clear") {
      cache.clear();
      console.log("Cache cleared");
    }
  });

materialCommand
  .command("list")
  .description("List all materials")
  .action(() => {
    const manager = MaterialManager.getInstance();
    const materials = manager.list();
    console.log("Materials:");
    if (materials.length === 0) {
      console.log("  No materials");
    } else {
      for (const material of materials) {
        console.log(`  - ${material.name} (${material.type}) - ${material.id}`);
      }
    }
  });

materialCommand
  .command("info")
  .description("Show material information")
  .argument("<id>", "Material ID")
  .action((id) => {
    const manager = MaterialManager.getInstance();
    const material = manager.find(id);
    if (material) {
      console.log("Material Info:");
      console.log(`  ID: ${material.id}`);
      console.log(`  Name: ${material.name}`);
      console.log(`  Type: ${material.type}`);
      console.log(`  Shader: ${material.shader}`);
      console.log(`  Enabled: ${material.enabled}`);
      console.log(`  Transparent: ${material.transparent}`);
      if (material.pbr) {
        console.log(`  PBR BaseColor: ${material.pbr.baseColor.join(",")}`);
        console.log(`  PBR Metallic: ${material.pbr.metallic}`);
        console.log(`  PBR Roughness: ${material.pbr.roughness}`);
      }
      console.log(`  Batching Key: ${material.batchingKey || "N/A"}`);
    } else {
      console.log("Material not found");
    }
  });

materialCommand
  .command("validate")
  .description("Validate a material")
  .argument("<id>", "Material ID")
  .action((id) => {
    const manager = MaterialManager.getInstance();
    const valid = manager.validate(id);
    console.log(`Material valid: ${valid}`);
  });

materialCommand
  .command("clone")
  .description("Clone a material")
  .argument("<id>", "Material ID")
  .action((id) => {
    const manager = MaterialManager.getInstance();
    const cloned = manager.clone(id);
    if (cloned) {
      console.log(`Material cloned: ${cloned.id}`);
    } else {
      console.log("Failed to clone material");
    }
  });

materialCommand
  .command("remove")
  .description("Remove a material")
  .argument("<id>", "Material ID")
  .action((id) => {
    const manager = MaterialManager.getInstance();
    const removed = manager.destroy(id);
    console.log(`Material removed: ${removed}`);
  });
