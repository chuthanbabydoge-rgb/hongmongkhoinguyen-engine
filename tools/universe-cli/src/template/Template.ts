export interface TemplateMetadata {
  id: string;
  name: string;
  description: string;
  category: string;
  version: string;
  author: string;
  icon: string;
  supportedPlatforms: string[];
  tags: string[];
}

export interface Template extends TemplateMetadata {
  create(outputDirectory: string, projectName: string): void;
  validate?(outputDirectory: string): boolean;
  postCreate?(outputDirectory: string): void;
}

export type TemplateStructure = {
  [entry: string]: string | TemplateStructure | null;
};
