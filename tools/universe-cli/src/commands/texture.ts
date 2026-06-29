import { Command } from "commander";
import { TextureManager, TextureEvents, TextureMipmapGenerator, TextureCompression, TextureGPUUploader } from "../texture/index.js";

export const textureCommand = new Command("texture");

textureCommand
  .description("Texture management commands");

textureCommand
  .command("import")
  .description("Import a texture")
  .argument("<path>", "Texture file path")
  .argument("<type>", "Texture type (Diffuse, Albedo, BaseColor, Normal, Height, Displacement, Specular, Metallic, Roughness, AO, Emission, Opacity, Mask, Noise, HDR, CubeMap, Volume, Array, Atlas, RenderTexture, Depth, Custom)")
  .action((path, type) => {
    const manager = TextureManager.getInstance();
    manager.import(path, type as any).then(texture => {
      if (texture) {
        console.log(`Texture imported: ${texture.id}`);
      } else {
        console.log("Failed to import texture");
      }
    });
  });

textureCommand
  .command("export")
  .description("Export a texture")
  .argument("<id>", "Texture ID")
  .argument("<path>", "Export path")
  .action((id, path) => {
    const manager = TextureManager.getInstance();
    manager.export(id, path).then(success => {
      console.log(`Texture exported: ${success}`);
    });
  });

textureCommand
  .command("compress")
  .description("Compress a texture")
  .argument("<id>", "Texture ID")
  .argument("<format>", "Compression format (none, bc1, bc2, bc3, bc4, bc5, bc6h, bc7, etc1, etc2, astc4x4, astc6x6, astc8x8, pvr)")
  .action((id, format) => {
    const manager = TextureManager.getInstance();
    manager.compress(id, format).then(success => {
      console.log(`Texture compressed: ${success}`);
    });
  });

textureCommand
  .command("mipmap")
  .description("Mipmap operations")
  .argument("<action>", "Action (generate, count, size)")
  .argument("<width>", "Texture width")
  .argument("<height>", "Texture height")
  .action((action, width, height) => {
    const w = parseInt(width);
    const h = parseInt(height);
    if (action === "generate") {
      const levels = TextureMipmapGenerator.generateMipmaps(w, h);
      console.log(`Generated ${levels.length} mipmap levels`);
    } else if (action === "count") {
      const count = TextureMipmapGenerator.calculateMipmapCount(w, h);
      console.log(`Mipmap count: ${count}`);
    } else if (action === "size") {
      const size = TextureMipmapGenerator.getMipmapSize(w, 1);
      console.log(`Mipmap size at level 1: ${size}`);
    }
  });

textureCommand
  .command("compression")
  .description("Compression information")
  .argument("<action>", "Action (formats, ratio, estimate)")
  .argument("<width>", "Texture width")
  .argument("<height>", "Texture height")
  .argument("<format>", "Compression format")
  .action((action, width, height, format) => {
    const w = parseInt(width);
    const h = parseInt(height);
    if (action === "formats") {
      const formats = TextureCompression.getSupportedFormats();
      console.log("Supported formats:");
      for (const fmt of formats) {
        console.log(`  - ${fmt}`);
      }
    } else if (action === "ratio") {
      const ratio = TextureCompression.getCompressionRatio(format as any);
      console.log(`Compression ratio: ${ratio}:1`);
    } else if (action === "estimate") {
      const size = TextureCompression.estimateCompressedSize(w, h, format as any);
      console.log(`Estimated compressed size: ${size} bytes`);
    }
  });

textureCommand
  .command("upload")
  .description("GPU upload operations")
  .argument("<action>", "Action (status)")
  .argument("<id>", "Texture ID")
  .action((action, id) => {
    const uploader = new TextureGPUUploader();
    if (action === "status") {
      const status = uploader.getUploadStatus(id);
      console.log(`Upload status: ${status?.status || "Not found"}`);
    }
  });

textureCommand
  .command("streaming")
  .description("Streaming operations")
  .argument("<action>", "Action (budget)")
  .argument("<value>", "Memory budget in MB")
  .action((action, value) => {
    const manager = TextureManager.getInstance();
    if (action === "budget") {
      manager.streaming.setMemoryBudget(parseInt(value));
      console.log(`Memory budget set to ${value} MB`);
    }
  });

textureCommand
  .command("atlas")
  .description("Create texture atlas")
  .argument("<ids>", "Comma-separated texture IDs")
  .action((ids) => {
    const manager = TextureManager.getInstance();
    const textureIds = ids.split(",");
    manager.createAtlas(textureIds).then(atlas => {
      if (atlas) {
        console.log(`Atlas created: ${atlas.id}`);
      } else {
        console.log("Failed to create atlas");
      }
    });
  });

textureCommand
  .command("list")
  .description("List all textures")
  .action(() => {
    const manager = TextureManager.getInstance();
    const textures = manager.list();
    console.log("Textures:");
    if (textures.length === 0) {
      console.log("  No textures");
    } else {
      for (const texture of textures) {
        console.log(`  - ${texture.name} (${texture.type}) - ${texture.id}`);
      }
    }
  });

textureCommand
  .command("info")
  .description("Show texture information")
  .argument("<id>", "Texture ID")
  .action((id) => {
    const manager = TextureManager.getInstance();
    const texture = manager.find(id);
    if (texture) {
      console.log("Texture Info:");
      console.log(`  ID: ${texture.id}`);
      console.log(`  Name: ${texture.name}`);
      console.log(`  Type: ${texture.type}`);
      console.log(`  Format: ${texture.format}`);
      console.log(`  Size: ${texture.width}x${texture.height}`);
      console.log(`  Mipmaps: ${texture.mipmaps}`);
      console.log(`  Streaming: ${texture.streaming}`);
    } else {
      console.log("Texture not found");
    }
  });

textureCommand
  .command("validate")
  .description("Validate a texture")
  .argument("<id>", "Texture ID")
  .action((id) => {
    const manager = TextureManager.getInstance();
    const valid = manager.validate(id);
    console.log(`Texture valid: ${valid}`);
  });
