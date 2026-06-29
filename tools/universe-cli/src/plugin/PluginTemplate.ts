import fs from "node:fs";
import path from "node:path";

export class PluginTemplate {
  static generate(pluginName: string, options: { author?: string; description?: string }): string {
    const manifest = {
      name: pluginName,
      version: "1.0.0",
      displayName: pluginName,
      description: options.description ?? "A HongMongKhoiNguyen plugin",
      author: options.author ?? "Your Name",
      engine: ">=1.0.0",
      permissions: ["event", "workspace"],
      main: "dist/index.js",
      dependencies: {}
    };

    const indexJs = `
import { PluginAPI, PluginContext } from "@hongmongkhoinguyen/plugin-sdk";

export default class MyPlugin implements PluginAPI {
  async activate(context: PluginContext): Promise<void> {
    context.logger.info("Plugin activated");
    
    // Register commands
    context.sdk.registerCommand({
      name: "my-command",
      description: "My custom command",
      handler: async (args) => {
        context.logger.info("Command executed");
      }
    });
  }

  async deactivate(context: PluginContext): Promise<void> {
    context.logger.info("Plugin deactivated");
  }

  async dispose(): Promise<void> {
    // Cleanup
  }
}
`.trim();

    const packageJson = {
      name: pluginName,
      version: "1.0.0",
      description: options.description ?? "A HongMongKhoiNguyen plugin",
      main: "dist/index.js",
      types: "dist/index.d.ts",
      scripts: {
        build: "tsc",
        dev: "tsc --watch"
      },
      dependencies: {
        "@hongmongkhoinguyen/plugin-sdk": "^1.0.0"
      },
      devDependencies: {
        typescript: "^5.0.0"
      }
    };

    const tsConfig = {
      compilerOptions: {
        target: "ES2020",
        module: "commonjs",
        lib: ["ES2020"],
        outDir: "./dist",
        rootDir: "./src",
        strict: true,
        esModuleInterop: true,
        skipLibCheck: true,
        forceConsistentCasingInFileNames: true,
        declaration: true,
        declarationMap: true,
        sourceMap: true
      },
      include: ["src/**/*"],
      exclude: ["node_modules", "dist"]
    };

    return JSON.stringify({
      "hmk-plugin.json": manifest,
      "src/index.ts": indexJs,
      "package.json": packageJson,
      "tsconfig.json": tsConfig
    }, null, 2);
  }

  static create(pluginName: string, targetPath: string, options: { author?: string; description?: string }): void {
    const template = this.generate(pluginName, options);
    const files = JSON.parse(template);

    for (const [filePath, content] of Object.entries(files)) {
      const fullPath = path.join(targetPath, filePath);
      const dir = path.dirname(fullPath);
      
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      
      fs.writeFileSync(fullPath, typeof content === "string" ? content : JSON.stringify(content, null, 2), "utf8");
    }
  }
}
