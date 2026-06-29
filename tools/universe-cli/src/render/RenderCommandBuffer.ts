import { RenderCommand, CommandFactory } from "./RenderCommand.js";

export class RenderCommandBuffer {
  private commands: RenderCommand[] = [];
  private recording = false;

  begin(): void {
    this.recording = true;
    this.commands = [];
  }

  end(): void {
    this.recording = false;
  }

  record(command: RenderCommand): void {
    if (!this.recording) {
      throw new Error("Command buffer is not recording");
    }
    this.commands.push(command);
  }

  submit(): RenderCommand[] {
    const commands = [...this.commands];
    this.commands = [];
    return commands;
  }

  clear(): void {
    this.commands = [];
  }

  execute(): void {
    for (const command of this.commands) {
      // Placeholder for command execution
    }
  }

  getCommands(): RenderCommand[] {
    return [...this.commands];
  }

  isEmpty(): boolean {
    return this.commands.length === 0;
  }

  isRecording(): boolean {
    return this.recording;
  }
}
