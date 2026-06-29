import fs from "node:fs";
import path from "node:path";
import { Framework } from "./Framework.js";
import { FrameworkRegistry } from "./FrameworkRegistry.js";
import { ModuleRegistry } from "../modules/ModuleRegistry.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface ValidationRule {
  name: string;
  validate: (framework: Framework, projectRoot: string) => ValidationResult;
}

export class FrameworkValidator {
  private rules: ValidationRule[] = [];

  constructor(
    private readonly frameworkRegistry: FrameworkRegistry,
    private readonly moduleRegistry: ModuleRegistry
  ) {
    this.registerDefaultRules();
  }

  private registerDefaultRules(): void {
    this.rules.push({
      name: "framework-exists",
      validate: (framework: Framework) => ({
        valid: true,
        errors: [],
        warnings: []
      })
    });

    this.rules.push({
      name: "framework-installed",
      validate: (framework: Framework, projectRoot: string) => {
        const installed = framework.validate(projectRoot);
        return {
          valid: installed,
          errors: installed ? [] : [`Framework ${framework.id} is not installed`],
          warnings: []
        };
      }
    });

    this.rules.push({
      name: "modules-installed",
      validate: (framework: Framework, projectRoot: string) => {
        const manifestPath = path.join(projectRoot, "hongmeng.json");
        if (!fs.existsSync(manifestPath)) {
          return {
            valid: false,
            errors: ["Project manifest not found"],
            warnings: []
          };
        }

        const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
        const installedModules = new Set((manifest.modules ?? []) as string[]);
        const missingModules = framework.modules.filter((m) => !installedModules.has(m));

        return {
          valid: missingModules.length === 0,
          errors: missingModules.map((m) => `Module not installed: ${m}`),
          warnings: []
        };
      }
    });

    this.rules.push({
      name: "dependencies-available",
      validate: (framework: Framework) => {
        const missingDeps = framework.dependencies.filter((d) => !this.frameworkRegistry.has(d));
        return {
          valid: missingDeps.length === 0,
          errors: missingDeps.map((d) => `Framework dependency not available: ${d}`),
          warnings: []
        };
      }
    });

    this.rules.push({
      name: "modules-available",
      validate: (framework: Framework) => {
        const missingModules = framework.modules.filter((m) => !this.moduleRegistry.has(m));
        return {
          valid: missingModules.length === 0,
          errors: missingModules.map((m) => `Module not available: ${m}`),
          warnings: []
        };
      }
    });
  }

  addRule(rule: ValidationRule): void {
    this.rules.push(rule);
  }

  removeRule(ruleName: string): void {
    this.rules = this.rules.filter((r) => r.name !== ruleName);
  }

  validate(frameworkId: string, projectRoot: string): ValidationResult {
    const framework = this.frameworkRegistry.find(frameworkId);
    if (!framework) {
      return {
        valid: false,
        errors: [`Framework not found: ${frameworkId}`],
        warnings: []
      };
    }

    const allErrors: string[] = [];
    const allWarnings: string[] = [];

    for (const rule of this.rules) {
      const result = rule.validate(framework, projectRoot);
      allErrors.push(...result.errors);
      allWarnings.push(...result.warnings);
    }

    return {
      valid: allErrors.length === 0,
      errors: allErrors,
      warnings: allWarnings
    };
  }

  validateAll(projectRoot: string): Map<string, ValidationResult> {
    const results = new Map<string, ValidationResult>();
    const frameworks = this.frameworkRegistry.list();

    for (const framework of frameworks) {
      results.set(framework.id, this.validate(framework.id, projectRoot));
    }

    return results;
  }

  getRules(): string[] {
    return this.rules.map((r) => r.name);
  }
}
