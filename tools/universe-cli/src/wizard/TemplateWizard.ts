import readline from "node:readline";
import { Template } from "../template/Template.js";

export class TemplateWizard {
  async selectTemplate(templates: Template[]): Promise<Template> {
    if (templates.length === 0) {
      throw new Error("No templates are available for selection.");
    }

    console.log("Select Template");
    templates.forEach((template, index) => {
      console.log(`${index + 1}. ${template.name} (${template.id}) - ${template.description}`);
    });

    const selected = await this.prompt("Enter template number:");
    const index = Number(selected.trim()) - 1;
    if (Number.isNaN(index) || index < 0 || index >= templates.length) {
      throw new Error("Invalid template selection.");
    }

    return templates[index];
  }

  private prompt(question: string): Promise<string> {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    return new Promise((resolve) => {
      rl.question(question + " ", (answer) => {
        rl.close();
        resolve(answer);
      });
    });
  }
}
