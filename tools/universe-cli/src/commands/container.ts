import { Command } from "commander";
import { ContainerManager } from "../container/ContainerManager.js";

export const containerCommand = new Command("container")
  .description("Inspect and validate the dependency injection container");

containerCommand
  .command("list")
  .description("List registered services")
  .action(async () => {
    const manager = await ContainerManager.create();
    console.log(JSON.stringify(manager.list(), null, 2));
  });

containerCommand
  .command("info")
  .description("Show information about a service")
  .argument("<service>")
  .action(async (service: string) => {
    const manager = await ContainerManager.create();
    const info = manager.info(service);
    if (!info) {
      console.log(`Service not found: ${service}`);
      return;
    }
    console.log(JSON.stringify(info, null, 2));
  });

containerCommand
  .command("validate")
  .description("Validate the container registrations")
  .action(async () => {
    const manager = await ContainerManager.create();
    const result = manager.validate();
    console.log(JSON.stringify(result, null, 2));
  });
