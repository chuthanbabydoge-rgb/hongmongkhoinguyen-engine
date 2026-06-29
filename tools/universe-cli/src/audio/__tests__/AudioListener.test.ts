import { describe, it, expect, beforeEach } from "vitest";
import { AudioListener, ListenerType } from "../AudioListener.js";

describe("AudioListener", () => {
  let listener: AudioListener;

  beforeEach(() => {
    listener = new AudioListener("listener_id", ListenerType.Main);
  });

  it("should create an AudioListener instance with correct properties", () => {
    expect(listener.id).toBe("listener_id");
    expect(listener.type).toBe(ListenerType.Main);
    expect(listener.enabled).toBe(true);
    expect(listener.priority).toBe(0);
  });

  it("should set position", () => {
    listener.setPosition(10, 20, 30);
    expect(listener.getPosition()).toEqual({ x: 10, y: 20, z: 30 });
  });

  it("should set orientation", () => {
    const forward = { x: 0, y: 0, z: 1 };
    const up = { x: 0, y: 1, z: 0 };
    listener.setOrientation(forward, up);
    expect(listener.getForward()).toEqual(forward);
    expect(listener.getUp()).toEqual(up);
  });

  it("should set velocity", () => {
    listener.setVelocity(1, 2, 3);
    expect(listener.getVelocity()).toEqual({ x: 1, y: 2, z: 3 });
  });

  it("should enable and disable", () => {
    listener.setEnabled(false);
    expect(listener.isEnabled()).toBe(false);
    listener.setEnabled(true);
    expect(listener.isEnabled()).toBe(true);
  });

  it("should set priority", () => {
    listener.setPriority(5);
    expect(listener.getPriority()).toBe(5);
  });

  it("should clone listener", () => {
    const clone = listener.clone();
    expect(clone.id).toBe(listener.id);
    expect(clone.type).toBe(listener.type);
    expect(clone.enabled).toBe(listener.enabled);
  });
});
