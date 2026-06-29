export type PackageType = "framework" | "plugin" | "module" | "template" | "sdk" | "asset" | "tool" | "runtime" | "library";

export interface Package {
  name: string;
  version: string;
  type: PackageType;
  description?: string;
  author?: string;
  license?: string;
  dependencies?: Record<string, string>;
  path?: string;
  installed?: boolean;
}
