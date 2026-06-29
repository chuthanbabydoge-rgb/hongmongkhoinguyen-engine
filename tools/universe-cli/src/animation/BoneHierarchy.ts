export class BoneHierarchy {
  private parentMap: Map<string, string> = new Map();
  private childrenMap: Map<string, string[]> = new Map();

  addBone(boneName: string, parentName: string): void {
    this.parentMap.set(boneName, parentName);
    
    if (!this.childrenMap.has(parentName)) {
      this.childrenMap.set(parentName, []);
    }
    this.childrenMap.get(parentName)?.push(boneName);
  }

  removeBone(boneName: string): void {
    const parent = this.parentMap.get(boneName);
    if (parent) {
      const children = this.childrenMap.get(parent);
      if (children) {
        const index = children.indexOf(boneName);
        if (index !== -1) {
          children.splice(index, 1);
        }
      }
    }
    this.parentMap.delete(boneName);
    this.childrenMap.delete(boneName);
  }

  getParent(boneName: string): string | undefined {
    return this.parentMap.get(boneName);
  }

  getChildren(boneName: string): string[] {
    return this.childrenMap.get(boneName) || [];
  }

  getRootBones(): string[] {
    const roots: string[] = [];
    for (const [bone, parent] of this.parentMap) {
      if (parent === "" || !this.parentMap.has(parent)) {
        roots.push(bone);
      }
    }
    return roots;
  }

  clone(): BoneHierarchy {
    const clone = new BoneHierarchy();
    clone.parentMap = new Map(this.parentMap);
    clone.childrenMap = new Map();
    for (const [key, value] of this.childrenMap) {
      clone.childrenMap.set(key, [...value]);
    }
    return clone;
  }
}
