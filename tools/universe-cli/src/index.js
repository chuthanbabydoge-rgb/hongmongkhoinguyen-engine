#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var banner_js_1 = require("./utils/banner.js");
var commander_1 = require("commander");
var generate_js_1 = require("./commands/generate.js");
var list_js_1 = require("./commands/list.js");
var doctor_js_1 = require("./commands/doctor.js");
var status_js_1 = require("./commands/status.js");
var validate_js_1 = require("./commands/validate.js");
var registry_js_1 = require("./commands/registry.js");
var program = new commander_1.Command();
program.addCommand(generate_js_1.generateCommand);
program.addCommand(list_js_1.listCommand);
program.addCommand(doctor_js_1.doctorCommand);
program.addCommand(status_js_1.statusCommand);
program.addCommand(validate_js_1.validateCommand);
program.addCommand(registry_js_1.registryCommand);
program
    .name("hongmongkhoinguyen")
    .description("🌌 Hồng Mông Khởi Nguyên CLI")
    .version("1.0.0");
(0, banner_js_1.banner)();
program.parse();
