export interface ShortcutKey {
  key: string;
  ctrl: boolean;
  shift: boolean;
  alt: boolean;
}

export class EditorShortcut {
  private id: string;
  private key: ShortcutKey;
  private commandId: string | null;
  private enabled: boolean;

  constructor(id: string, key: ShortcutKey) {
    this.id = id;
    this.key = key;
    this.commandId = null;
    this.enabled = true;
  }

  getId(): string {
    return this.id;
  }

  getKey(): ShortcutKey {
    return this.key;
  }

  setKey(key: ShortcutKey): void {
    this.key = key;
  }

  getCommandId(): string | null {
    return this.commandId;
  }

  setCommandId(commandId: string | null): void {
    this.commandId = commandId;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  matches(key: string, ctrl: boolean, shift: boolean, alt: boolean): boolean {
    return this.key.key === key &&
           this.key.ctrl === ctrl &&
           this.key.shift === shift &&
           this.key.alt === alt;
  }

  clone(): EditorShortcut {
    const cloned = new EditorShortcut(this.id, { ...this.key });
    cloned.setCommandId(this.commandId);
    cloned.setEnabled(this.enabled);
    return cloned;
  }
}

export class ShortcutRegistry {
  private shortcuts: Map<string, EditorShortcut>;

  constructor() {
    this.shortcuts = new Map();
    this.registerDefaultShortcuts();
  }

  private registerDefaultShortcuts(): void {
    this.register(new EditorShortcut("copy", { key: "c", ctrl: true, shift: false, alt: false }));
    this.register(new EditorShortcut("paste", { key: "v", ctrl: true, shift: false, alt: false }));
    this.register(new EditorShortcut("undo", { key: "z", ctrl: true, shift: false, alt: false }));
    this.register(new EditorShortcut("redo", { key: "y", ctrl: true, shift: false, alt: false }));
    this.register(new EditorShortcut("delete", { key: "Delete", ctrl: false, shift: false, alt: false }));
    this.register(new EditorShortcut("rename", { key: "F2", ctrl: false, shift: false, alt: false }));
    this.register(new EditorShortcut("duplicate", { key: "d", ctrl: true, shift: false, alt: false }));
    this.register(new EditorShortcut("save", { key: "s", ctrl: true, shift: false, alt: false }));
    this.register(new EditorShortcut("saveAll", { key: "s", ctrl: true, shift: true, alt: false }));
    this.register(new EditorShortcut("play", { key: " ", ctrl: false, shift: false, alt: false }));
  }

  register(shortcut: EditorShortcut): void {
    this.shortcuts.set(shortcut.getId(), shortcut);
  }

  unregister(id: string): void {
    this.shortcuts.delete(id);
  }

  get(id: string): EditorShortcut | undefined {
    return this.shortcuts.get(id);
  }

  getByKey(key: string, ctrl: boolean, shift: boolean, alt: boolean): EditorShortcut | undefined {
    return Array.from(this.shortcuts.values()).find(s => s.matches(key, ctrl, shift, alt));
  }

  getAll(): EditorShortcut[] {
    return Array.from(this.shortcuts.values());
  }

  clear(): void {
    this.shortcuts.clear();
  }
}
