import { AnimationClip } from "./AnimationClip.js";
import { AnimationClipLibrary } from "./AnimationClipLibrary.js";
import { AnimationImporter, ImportFormat } from "./AnimationImporter.js";

export class AnimationLoader {
  private library: AnimationClipLibrary;
  private importer: AnimationImporter;
  private cache: Map<string, AnimationClip> = new Map();
  private useCache: boolean;

  constructor(library: AnimationClipLibrary) {
    this.library = library;
    this.importer = new AnimationImporter();
    this.useCache = true;
  }

  setLibrary(library: AnimationClipLibrary): void {
    this.library = library;
  }

  getLibrary(): AnimationClipLibrary {
    return this.library;
  }

  setImporter(importer: AnimationImporter): void {
    this.importer = importer;
  }

  getImporter(): AnimationImporter {
    return this.importer;
  }

  setUseCache(use: boolean): void {
    this.useCache = use;
  }

  shouldUseCache(): boolean {
    return this.useCache;
  }

  async load(filePath: string): Promise<AnimationClip | null> {
    if (this.useCache && this.cache.has(filePath)) {
      return this.cache.get(filePath) || null;
    }

    const clip = await this.importer.import(filePath);
    if (clip) {
      this.library.addClip(clip);
      if (this.useCache) {
        this.cache.set(filePath, clip);
      }
    }

    return clip;
  }

  loadSync(filePath: string): AnimationClip | null {
    if (this.useCache && this.cache.has(filePath)) {
      return this.cache.get(filePath) || null;
    }

    const clip = this.importer.importSync(filePath);
    if (clip) {
      this.library.addClip(clip);
      if (this.useCache) {
        this.cache.set(filePath, clip);
      }
    }

    return clip;
  }

  async loadMultiple(filePaths: string[]): Promise<AnimationClip[]> {
    const clips: AnimationClip[] = [];
    
    for (const filePath of filePaths) {
      const clip = await this.load(filePath);
      if (clip) {
        clips.push(clip);
      }
    }

    return clips;
  }

  loadMultipleSync(filePaths: string[]): AnimationClip[] {
    const clips: AnimationClip[] = [];
    
    for (const filePath of filePaths) {
      const clip = this.loadSync(filePath);
      if (clip) {
        clips.push(clip);
      }
    }

    return clips;
  }

  unload(filePath: string): void {
    this.cache.delete(filePath);
  }

  clearCache(): void {
    this.cache.clear();
  }

  getCacheSize(): number {
    return this.cache.size;
  }

  isLoaded(filePath: string): boolean {
    return this.cache.has(filePath);
  }

  clone(): AnimationLoader {
    const clone = new AnimationLoader(this.library);
    clone.importer = this.importer.clone();
    clone.cache = new Map(this.cache);
    clone.useCache = this.useCache;
    return clone;
  }
}
