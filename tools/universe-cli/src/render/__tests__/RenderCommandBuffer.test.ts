import { RenderCommandBuffer } from "../RenderCommandBuffer.js";
import { CommandFactory } from "../RenderCommand.js";

describe("RenderCommandBuffer", () => {
  test("should begin recording", () => {
    const buffer = new RenderCommandBuffer();
    buffer.begin();
    expect(buffer.isRecording()).toBe(true);
  });

  test("should end recording", () => {
    const buffer = new RenderCommandBuffer();
    buffer.begin();
    buffer.end();
    expect(buffer.isRecording()).toBe(false);
  });

  test("should record command", () => {
    const buffer = new RenderCommandBuffer();
    buffer.begin();
    const command = CommandFactory.draw(3);
    buffer.record(command);
    expect(buffer.getCommands().length).toBe(1);
  });

  test("should submit commands", () => {
    const buffer = new RenderCommandBuffer();
    buffer.begin();
    const command = CommandFactory.draw(3);
    buffer.record(command);
    buffer.end();
    const submitted = buffer.submit();
    expect(submitted.length).toBe(1);
  });

  test("should clear buffer", () => {
    const buffer = new RenderCommandBuffer();
    buffer.begin();
    buffer.record(CommandFactory.draw(3));
    buffer.clear();
    expect(buffer.isEmpty()).toBe(true);
  });

  test("should execute commands", () => {
    const buffer = new RenderCommandBuffer();
    buffer.begin();
    buffer.record(CommandFactory.draw(3));
    buffer.end();
    buffer.execute();
    expect(buffer.getCommands().length).toBe(1);
  });
});
