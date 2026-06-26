#!/usr/bin/env node
import { banner } from "./utils/banner.js";
import { logger } from "./utils/logger.js";
import { Command } from "commander";
import chalk from "chalk";
import { generateCommand } from "./commands/generate.js";
import { listCommand } from "./commands/list.js";
import { doctorCommand } from "./commands/doctor.js";
import { statusCommand } from "./commands/status.js";
import { validateCommand } from "./commands/validate.js";
import { registryCommand } from "./commands/registry.js";
import { initCommand } from "./commands/init.js";

const program = new Command();
program.addCommand(generateCommand);
program.addCommand(listCommand);
program.addCommand(doctorCommand);
program.addCommand(statusCommand);
program.addCommand(validateCommand);
program.addCommand(registryCommand);
program.addCommand(initCommand);

program
  .name("hongmongkhoinguyen")
  .description("🌌 Hồng Mông Khởi Nguyên CLI")
  .version("1.0.0");

banner();

program.parse();