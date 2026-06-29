import { describe, it, expect, beforeEach } from "vitest";
import { AnimationRegistry } from "../AnimationRegistry.js";
import { AnimationClip } from "../AnimationClip.js";

describe("AnimationRegistry", () => {
  let registry: AnimationRegistry;

  beforeEach(() => {
    registry = AnimationRegistry.getInstance();
    registry.clear();
  });

  it("should be a singleton", () => {
    const instance1 = AnimationRegistry.getInstance();
    const instance2 = AnimationRegistry.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should register and retrieve clips", () => {
    const clip = new AnimationClip("test_id", "TestClip", 1.0);
    registry.registerClip(clip);
    
    const retrieved = registry.getClip("test_id");
    expect(retrieved).toBeDefined();
    expect(retrieved?.name).toBe("TestClip");
  });

  it("should return all clips", () => {
    const clip1 = new AnimationClip("id1", "Clip1", 1.0);
    const clip2 = new AnimationClip("id2", "Clip2", 1.0);
    registry.registerClip(clip1);
    registry.registerClip(clip2);
    
    const clips = registry.getAllClips();
    expect(clips.length).toBe(2);
  });

  it("should return statistics", () => {
    const clip = new AnimationClip("test_id", "TestClip", 1.0);
    registry.registerClip(clip);
    
    const stats = registry.getStatistics();
    expect(stats.clipCount).toBe(1);
  });
});
