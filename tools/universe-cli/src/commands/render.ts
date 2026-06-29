import { Command } from "commander";
import { RendererManager, RendererEvents, RenderPipeline, RenderGraph, RenderStatisticsManager, RenderProfiler, RenderBackend, BackendType } from "../render/index.js";

export const renderCommand = new Command("render");

renderCommand
  .description("Renderer management commands");

renderCommand
  .command("list")
  .description("List all available renderers")
  .action(() => {
    const manager = RendererManager.getInstance();
    const renderers = manager.registry.list();
    console.log("Available Renderers:");
    if (renderers.length === 0) {
      console.log("  No renderers registered");
    } else {
      for (const renderer of renderers) {
        console.log(`  - ${renderer.backend.type} (${renderer.id})`);
      }
    }
  });

renderCommand
  .command("info")
  .description("Show renderer information")
  .action(() => {
    const manager = RendererManager.getInstance();
    const current = manager.getCurrentRenderer();
    if (current) {
      console.log("Current Renderer:");
      console.log(`  ID: ${current.id}`);
      console.log(`  Type: ${current.backend.type}`);
      console.log(`  Name: ${current.backend.name}`);
      console.log(`  Initialized: ${current.initialized}`);
    } else {
      console.log("No current renderer");
    }
  });

renderCommand
  .command("backend")
  .description("Show backend information")
  .action(() => {
    console.log("Available Backends:");
    console.log("  - Null");
    console.log("  - OpenGL");
    console.log("  - Vulkan");
    console.log("  - DirectX12");
    console.log("  - Metal");
    console.log("  - WebGPU");
  });

renderCommand
  .command("pipeline")
  .description("Pipeline management")
  .argument("<action>", "Action (list, execute)")
  .action((action) => {
    const pipeline = new RenderPipeline();
    if (action === "list") {
      const passes = pipeline.list();
      console.log("Pipeline Passes:");
      for (const pass of passes) {
        console.log(`  - ${pass.name} (${pass.type}) - Priority: ${pass.priority}`);
      }
    } else if (action === "execute") {
      pipeline.execute();
      console.log("Pipeline executed");
    }
  });

renderCommand
  .command("graph")
  .description("Graph management")
  .argument("<action>", "Action (validate)")
  .action((action) => {
    const graph = new RenderGraph();
    if (action === "validate") {
      const valid = graph.validate();
      console.log(`Graph valid: ${valid}`);
    }
  });

renderCommand
  .command("stats")
  .description("Show render statistics")
  .action(() => {
    const stats = new RenderStatisticsManager();
    const statistics = stats.getStatistics();
    console.log("Render Statistics:");
    console.log(`  Frame Count: ${statistics.frameCount}`);
    console.log(`  Draw Calls: ${statistics.drawCalls}`);
    console.log(`  Triangles: ${statistics.triangles}`);
    console.log(`  Vertices: ${statistics.vertices}`);
    console.log(`  FPS: ${statistics.fps.toFixed(2)}`);
    console.log(`  Frame Time: ${statistics.frameTime.toFixed(2)}ms`);
  });

renderCommand
  .command("profiler")
  .description("Profiler management")
  .argument("<action>", "Action (report)")
  .action((action) => {
    const profiler = new RenderProfiler();
    if (action === "report") {
      console.log(profiler.getReport());
    }
  });

renderCommand
  .command("status")
  .description("Show renderer status")
  .action(() => {
    const manager = RendererManager.getInstance();
    console.log(`Renderer Status: ${manager.status()}`);
  });

renderCommand
  .command("validate")
  .description("Validate renderer configuration")
  .action(() => {
    const manager = RendererManager.getInstance();
    const valid = manager.validate();
    console.log(`Renderer Valid: ${valid}`);
  });

renderCommand
  .command("start")
  .description("Start the renderer")
  .action(() => {
    const manager = RendererManager.getInstance();
    manager.start();
    console.log("Renderer started");
  });

renderCommand
  .command("stop")
  .description("Stop the renderer")
  .action(() => {
    const manager = RendererManager.getInstance();
    manager.stop();
    console.log("Renderer stopped");
  });
