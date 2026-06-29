export type ConfigScope = "application" | "workspace" | "project" | "runtime" | "plugin" | "framework";

export type Environment = "development" | "testing" | "staging" | "production";

export interface ConfigurationData {
  [key: string]: unknown;
}

export interface ConfigurationOptions {
  scope: ConfigScope;
  environment?: Environment;
  root?: string;
}
