import { ProjectType } from "./ProjectManifest.js";

export type ProjectState = "created" | "loaded" | "validated" | "opened" | "running" | "building" | "built" | "closed" | "disposed";

export interface ProjectAPI {
  initialize(context: unknown): Promise<void>;
  open(context: unknown): Promise<void>;
  close(context: unknown): Promise<void>;
  build(context: unknown): Promise<void>;
  dispose(): Promise<void>;
}

export interface Project {
  id: string;
  name: string;
  displayName: string;
  version: string;
  type: ProjectType;
  framework: string;
  engine: string;
  workspace: string;
  runtime: string;
  plugins: string[];
  packages: string[];
  modules: string[];
  assets: string;
  build: string;
  state: ProjectState;
  path: string;
  createdAt: number;
  openedAt?: number;
  builtAt?: number;
}
