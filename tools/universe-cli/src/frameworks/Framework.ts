export interface FrameworkMetadata {
  id: string;
  name: string;
  description: string;
  version: string;
  author: string;
  category: string;
  tags: string[];
  modules: string[];
  dependencies: string[];
}

export interface Framework extends FrameworkMetadata {
  install(projectRoot: string): void;
  validate(projectRoot: string): boolean;
  postInstall(projectRoot: string): void;
}
