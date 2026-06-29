import { Command } from "commander";
import { ShaderManager, ShaderEvents, ShaderDiagnostics, ShaderHotReload } from "../shader/index.js";

export const shaderCommand = new Command("shader");

shaderCommand
  .description("Shader management commands");

shaderCommand
  .command("create")
  .description("Create a new shader")
  .argument("<name>", "Shader name")
  .argument("<stage>", "Shader stage (Vertex, Fragment, Pixel, Geometry, TessellationControl, TessellationEvaluation, Compute, Mesh, Task, RayGeneration, AnyHit, ClosestHit, Miss, Intersection, Callable)")
  .argument("<language>", "Shader language (GLSL, HLSL, WGSL, MSL, SPIRV)")
  .action((name, stage, language) => {
    const manager = ShaderManager.getInstance();
    const shader = manager.create(name, stage as any, language as any);
    if (shader) {
      console.log(`Shader created: ${shader.id}`);
    } else {
      console.log("Failed to create shader");
    }
  });

shaderCommand
  .command("compile")
  .description("Compile a shader")
  .argument("<id>", "Shader ID")
  .argument("<target>", "Compilation target (OpenGL, OpenGLES, DirectX11, DirectX12, Vulkan, Metal, WebGPU)")
  .action(async (id, target) => {
    const manager = ShaderManager.getInstance();
    const compiled = await manager.compile(id, target as any);
    console.log(`Shader compiled: ${compiled}`);
  });

shaderCommand
  .command("validate")
  .description("Validate a shader")
  .argument("<id>", "Shader ID")
  .action((id) => {
    const manager = ShaderManager.getInstance();
    const valid = manager.validate(id);
    console.log(`Shader valid: ${valid}`);
  });

shaderCommand
  .command("reflect")
  .description("Reflect a shader")
  .argument("<id>", "Shader ID")
  .action((id) => {
    const manager = ShaderManager.getInstance();
    const reflected = manager.reflect(id);
    console.log(`Shader reflected: ${reflected}`);
  });

shaderCommand
  .command("diagnostics")
  .description("Shader diagnostics")
  .argument("<id>", "Shader ID")
  .action((id) => {
    const manager = ShaderManager.getInstance();
    const shader = manager.find(id);
    if (shader) {
      const diagnostics = new ShaderDiagnostics();
      const report = diagnostics.analyze(id, shader.source || "");
      const formatted = diagnostics.formatReport(report);
      for (const line of formatted) {
        console.log(line);
      }
    } else {
      console.log("Shader not found");
    }
  });

shaderCommand
  .command("hotreload")
  .description("Hot reload operations")
  .argument("<action>", "Action (enable, disable, status)")
  .action((action) => {
    const hotReload = new ShaderHotReload();
    if (action === "enable") {
      hotReload.enable();
      console.log("Hot reload enabled");
    } else if (action === "disable") {
      hotReload.disable();
      console.log("Hot reload disabled");
    } else if (action === "status") {
      console.log(`Hot reload enabled: ${hotReload.isEnabled()}`);
    }
  });

shaderCommand
  .command("variants")
  .description("List shader variants")
  .argument("<id>", "Shader ID")
  .action((id) => {
    const manager = ShaderManager.getInstance();
    const variants = manager.variant.listVariants(id);
    console.log(`Variants: ${variants.length}`);
  });

shaderCommand
  .command("cache")
  .description("Cache management")
  .argument("<action>", "Action (clean)")
  .action((action) => {
    if (action === "clean") {
      const manager = ShaderManager.getInstance();
      manager.shaderCache.clear();
      console.log("Cache cleaned");
    }
  });

shaderCommand
  .command("library")
  .description("Shader library commands")
  .argument("<action>", "Action (list)")
  .action((action) => {
    if (action === "list") {
      const manager = ShaderManager.getInstance();
      const categories = manager.library.listCategories();
      console.log("Categories:");
      for (const category of categories) {
        console.log(`  - ${category}`);
      }
    }
  });

shaderCommand
  .command("info")
  .description("Show shader information")
  .argument("<id>", "Shader ID")
  .action((id) => {
    const manager = ShaderManager.getInstance();
    const shader = manager.find(id);
    if (shader) {
      console.log("Shader Info:");
      console.log(`  ID: ${shader.id}`);
      console.log(`  Name: ${shader.name}`);
      console.log(`  Stage: ${shader.stage}`);
      console.log(`  Language: ${shader.language}`);
      console.log(`  Entry Point: ${shader.entryPoint}`);
      console.log(`  Target: ${shader.target}`);
      console.log(`  Compiled: ${shader.compiled}`);
      console.log(`  Validated: ${shader.validated}`);
      console.log(`  Reflected: ${shader.reflected}`);
    } else {
      console.log("Shader not found");
    }
  });
