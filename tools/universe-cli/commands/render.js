import { Command } from "commander";
import { RendererManager } from "../src/render/index.js";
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
    }
    else {
        for (const renderer of renderers) {
            console.log(`  - ${renderer.type} (${renderer.id})`);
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
        console.log(`  Type: ${current.type}`);
        console.log(`  Initialized: ${current.initialized}`);
        console.log(`  Running: ${current.running}`);
        console.log(`  Device: ${current.device.rendererName}`);
        console.log(`  GPU: ${current.device.gpuName}`);
        console.log(`  VRAM: ${current.device.vram} MB`);
    }
    else {
        console.log("No current renderer");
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
