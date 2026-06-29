export class ShaderPreprocessor {
  private defines = new Map<string, string>();

  addDefine(name: string, value: string = "1"): void {
    this.defines.set(name, value);
  }

  removeDefine(name: string): void {
    this.defines.delete(name);
  }

  getDefine(name: string): string | undefined {
    return this.defines.get(name);
  }

  process(source: string): string {
    let processed = source;
    for (const [name, value] of this.defines.entries()) {
      const regex = new RegExp(`#define\\s+${name}\\s+(\\S+)`, "g");
      processed = processed.replace(regex, `#define ${name} ${value}`);
    }
    return processed;
  }

  clear(): void {
    this.defines.clear();
  }
}
