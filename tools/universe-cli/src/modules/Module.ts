export interface ModuleMetadata {
  id: string;
  name: string;
  description: string;
  version: string;
  author: string;
  dependencies: string[];
  tags: string[];
  category: string;
}

export interface Module extends ModuleMetadata {
  install(projectRoot: string): void;
  uninstall(projectRoot: string): void;
  validate(projectRoot: string): boolean;
  postInstall(projectRoot: string): void;
}
