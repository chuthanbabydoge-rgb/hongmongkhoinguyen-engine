export enum CommandType {
  OpenProject,
  Save,
  SaveAll,
  NewScene,
  Build,
  Play,
  Pause,
  Stop,
  ImportAsset,
  Refresh,
  Recompile
}

export interface CommandHandler {
  execute: () => void;
  canExecute: () => boolean;
}

export class EditorCommand {
  private id: string;
  private type: CommandType;
  private name: string;
  private description: string;
  private handler: CommandHandler | null;

  constructor(id: string, type: CommandType, name: string, description: string) {
    this.id = id;
    this.type = type;
    this.name = name;
    this.description = description;
    this.handler = null;
  }

  getId(): string {
    return this.id;
  }

  getType(): CommandType {
    return this.type;
  }

  getName(): string {
    return this.name;
  }

  setName(name: string): void {
    this.name = name;
  }

  getDescription(): string {
    return this.description;
  }

  setDescription(description: string): void {
    this.description = description;
  }

  getHandler(): CommandHandler | null {
    return this.handler;
  }

  setHandler(handler: CommandHandler): void {
    this.handler = handler;
  }

  execute(): boolean {
    if (!this.handler) {
      return false;
    }
    if (!this.handler.canExecute()) {
      return false;
    }
    this.handler.execute();
    return true;
  }

  canExecute(): boolean {
    if (!this.handler) {
      return false;
    }
    return this.handler.canExecute();
  }

  clone(): EditorCommand {
    const cloned = new EditorCommand(this.id, this.type, this.name, this.description);
    if (this.handler) {
      cloned.setHandler(this.handler);
    }
    return cloned;
  }
}
