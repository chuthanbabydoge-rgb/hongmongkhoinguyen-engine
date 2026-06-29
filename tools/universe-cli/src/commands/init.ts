import path from "node:path";
import { Command } from "commander";
import { TemplateEngine } from "../template/TemplateEngine.js";
import { TemplateWizard } from "../wizard/TemplateWizard.js";

export const initCommand = new Command("init")
  .description("Initialize a new Hồng Mông Khởi Nguyên project from a template")
  .argument("<projectName>")
  .option("-t, --template <template>", "Specify a template id to initialize the project")
  .action(async (projectName: string, options: { template?: string }) => {
    const engine = await TemplateEngine.create();
    const outputDirectory = path.join(process.cwd(), projectName);
    const templateId = options.template;

    let selectedTemplate = templateId;
    if (!selectedTemplate) {
      const templates = engine.listTemplates();
      const wizard = new TemplateWizard();
      const choice = await wizard.selectTemplate(templates);
      selectedTemplate = choice.id;
    }

    console.log("Creating project...");
    console.log(`Using template: ${selectedTemplate}`);
    await engine.init(projectName, selectedTemplate, outputDirectory);
    console.log("Project generated successfully.");
  });
