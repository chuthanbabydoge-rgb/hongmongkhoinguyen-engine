import fs from "node:fs";
import path from "node:path";
import { ConfigurationData, ConfigScope, Environment } from "./Configuration.js";
import { ConfigurationSchema } from "./ConfigurationSchema.js";

export class ConfigurationLoader {
  loadJson(filePath: string): ConfigurationData {
    if (!fs.existsSync(filePath)) {
      return {};
    }

    try {
      const raw = fs.readFileSync(filePath, "utf8");
      return JSON.parse(raw);
    } catch (error) {
      throw new Error(`Failed to load config from ${filePath}: ${(error as Error).message}`);
    }
  }

  loadEnv(filePath: string): ConfigurationData {
    if (!fs.existsSync(filePath)) {
      return {};
    }

    try {
      const raw = fs.readFileSync(filePath, "utf8");
      const data: ConfigurationData = {};
      
      raw.split("\n").forEach((line) => {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith("#")) {
          const [key, ...valueParts] = trimmed.split("=");
          const value = valueParts.join("=").replace(/^["']|["']$/g, "");
          data[key] = value;
        }
      });

      return data;
    } catch (error) {
      throw new Error(`Failed to load env from ${filePath}: ${(error as Error).message}`);
    }
  }

  loadConfigFiles(root: string, scope: ConfigScope, environment?: Environment): ConfigurationData {
    const merged: ConfigurationData = {};

    const configFiles = [
      "hongmeng.config.json",
      ".env",
      `.env.${environment ?? "development"}`
    ];

    for (const file of configFiles) {
      const filePath = path.join(root, file);
      if (file.endsWith(".json")) {
        Object.assign(merged, this.loadJson(filePath));
      } else if (file.startsWith(".env")) {
        Object.assign(merged, this.loadEnv(filePath));
      }
    }

    return merged;
  }

  saveJson(filePath: string, data: ConfigurationData): void {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
    } catch (error) {
      throw new Error(`Failed to save config to ${filePath}: ${(error as Error).message}`);
    }
  }
}
