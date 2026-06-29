import { AnimationClip } from "./AnimationClip.js";

export class AnimationClipLibrary {
  private clips: Map<string, AnimationClip> = new Map();
  private categories: Map<string, string[]> = new Map();

  addClip(clip: AnimationClip): void {
    this.clips.set(clip.id, clip);
  }

  getClip(id: string): AnimationClip | undefined {
    return this.clips.get(id);
  }

  getClipByName(name: string): AnimationClip | undefined {
    for (const clip of this.clips.values()) {
      if (clip.name === name) {
        return clip;
      }
    }
    return undefined;
  }

  removeClip(id: string): void {
    this.clips.delete(id);
  }

  getAllClips(): AnimationClip[] {
    return Array.from(this.clips.values());
  }

  getClipsByCategory(category: string): AnimationClip[] {
    const clipIds = this.categories.get(category) || [];
    return clipIds.map(id => this.clips.get(id)).filter((c): c is AnimationClip => c !== undefined);
  }

  addCategory(category: string, clipIds: string[]): void {
    this.categories.set(category, clipIds);
  }

  removeCategory(category: string): void {
    this.categories.delete(category);
  }

  getCategories(): string[] {
    return Array.from(this.categories.keys());
  }

  hasClip(id: string): boolean {
    return this.clips.has(id);
  }

  clear(): void {
    this.clips.clear();
    this.categories.clear();
  }

  getClipCount(): number {
    return this.clips.size;
  }

  clone(): AnimationClipLibrary {
    const clone = new AnimationClipLibrary();
    for (const clip of this.clips.values()) {
      clone.addClip(clip.clone());
    }
    for (const [category, clipIds] of this.categories) {
      clone.addCategory(category, [...clipIds]);
    }
    return clone;
  }
}
