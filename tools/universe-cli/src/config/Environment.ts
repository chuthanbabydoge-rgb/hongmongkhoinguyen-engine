import { Environment } from "./Configuration.js";

export class EnvironmentManager {
  private static instance: EnvironmentManager;
  private currentEnvironment: Environment = "development";

  static getInstance(): EnvironmentManager {
    if (!EnvironmentManager.instance) {
      EnvironmentManager.instance = new EnvironmentManager();
    }
    return EnvironmentManager.instance;
  }

  setEnvironment(env: Environment): void {
    this.currentEnvironment = env;
  }

  getEnvironment(): Environment {
    return this.currentEnvironment;
  }

  isDevelopment(): boolean {
    return this.currentEnvironment === "development";
  }

  isTesting(): boolean {
    return this.currentEnvironment === "testing";
  }

  isStaging(): boolean {
    return this.currentEnvironment === "staging";
  }

  isProduction(): boolean {
    return this.currentEnvironment === "production";
  }

  static fromNodeEnv(): Environment {
    const env = process.env.NODE_ENV as Environment;
    if (env === "development" || env === "testing" || env === "staging" || env === "production") {
      return env;
    }
    return "development";
  }
}
