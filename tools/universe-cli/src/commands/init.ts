import { Command } from "commander";
import { HongMongKhoiNguyenWizard } from "../wizard/HongMongKhoiNguyenWizard.js";

export const initCommand = new Command("init")
  .description("Initialize a new Hồng Mông Khởi Nguyên project")
  .argument("<name>")
  .option("-t, --template <template>", "Template name to use")
  .action(async (name: string, options: { template?: string }) => {
    const wizard = new HongMongKhoiNguyenWizard();
    await wizard.initializeProject(name, options.template);
  });
