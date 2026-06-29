import fs from "node:fs";
import path from "node:path";
import { Workspace } from "./Workspace.js";
import { FrameworkManager } from "../frameworks/FrameworkManager.js";
import { ModuleManager } from "../modules/ModuleManager.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

const REQUIRED_DIRECTORIES = [
  "apps",
  "services",
  "packages",
  "plugins",
  "assets",
  "configs",
  "scripts",
  "docs",
  "tools"
];

export class WorkspaceValidator {
  async validate(workspace: Workspace): Promise<ValidationResult> {
    const errors: string[] = [];
    const warnings: string[] = [];
    const root = workspace.root;

    if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
      errors.push(`Workspace root does not exist: ${root}`);
      return { valid: false, errors, warnings };
    }

    REQUIRED_DIRECTORIES.forEach((directory) => {
      const directoryPath = path.join(root, directory);
      if (!fs.existsSync(directoryPath) || !fs.statSync(directoryPath).isDirectory()) {
        errors.push(`Missing workspace directory: ${directory}`);
      }
    });

    const manifest = workspace.manifest;
    if (!manifest.name || typeof manifest.name !== "string") {
      errors.push("Workspace manifest missing required property: name");
    }

    if (manifest.engine !== "HongMongKhoiNguyen Engine") {
      errors.push("Workspace manifest engine must be HongMongKhoiNguyen Engine");
    }

    if (!manifest.version || typeof manifest.version !== "string") {
      errors.push("Workspace manifest missing required property: version");
    }

    if (!Array.isArray(manifest.apps)) {
      errors.push("Workspace manifest property apps must be an array");
    }
    if (!Array.isArray(manifest.services)) {
      errors.push("Workspace manifest property services must be an array");
    }
    if (!Array.isArray(manifest.packages)) {
      errors.push("Workspace manifest property packages must be an array");
    }
    if (!Array.isArray(manifest.plugins)) {
      errors.push("Workspace manifest property plugins must be an array");
    }

    if (manifest.framework) {
      const frameworkManager = await FrameworkManager.create();
      if (!frameworkManager.info(manifest.framework)) {
        errors.push(`Framework not found: ${manifest.framework}`);
      }
    }

    const moduleManager = await ModuleManager.create();
    for (const moduleId of manifest.modules ?? []) {
      if (!moduleManager.info(moduleId)) {
        errors.push(`Module not found: ${moduleId}`);
      }
    }

    const pluginRoot = path.join(root, "plugins");
    for (const pluginName of manifest.plugins ?? []) {
      const pluginPath = path.join(pluginRoot, pluginName);
      if (!fs.existsSync(pluginPath) || !fs.statSync(pluginPath).isDirectory()) {
        errors.push(`Plugin not found: ${pluginName}`);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }
}
