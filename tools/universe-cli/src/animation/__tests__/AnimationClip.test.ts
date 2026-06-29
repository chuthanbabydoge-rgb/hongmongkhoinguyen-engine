import { describe, it, expect } from "vitest";
import { AnimationClip } from "../AnimationClip.js";

describe("AnimationClip", () => {
  it("should create an animation clip with default values", () => {
    const clip = new AnimationClip("test_id", "TestClip", 1.0);
    expect(clip.id).toBe("test_id");
    expect(clip.name).toBe("TestClip");
    expect(clip.duration).toBe(1.0);
    expect(clip.getFrameRate()).toBe(30);
  });

  it("should set and get frame rate", () => {
    const clip = new AnimationClip("test_id", "TestClip", 1.0);
    clip.setFrameRate(60);
    expect(clip.getFrameRate()).toBe(60);
  });

  it("should add and retrieve curves", () => {
    const clip = new AnimationClip("test_id", "TestClip", 1.0);
    const curve = { evaluate: (time: number) => time * 2 };
    clip.addCurve("test_property", curve as any);
    const retrieved = clip.getCurve("test_property");
    expect(retrieved).toBeDefined();
  });

  it("should clone animation clip", () => {
    const clip = new AnimationClip("test_id", "TestClip", 1.0);
    const clone = clip.clone();
    expect(clone.id).toBe(clip.id);
    expect(clone.name).toBe(clip.name);
    expect(clone.duration).toBe(clip.duration);
  });
});
