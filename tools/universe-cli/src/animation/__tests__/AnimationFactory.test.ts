import { describe, it, expect } from "vitest";
import { AnimationFactory } from "../AnimationFactory.js";
import { AnimationClip } from "../AnimationClip.js";
import { Skeleton } from "../Skeleton.js";

describe("AnimationFactory", () => {
  it("should create animation clip", () => {
    const clip = AnimationFactory.createAnimationClip("test_id", "TestClip", 1.0);
    expect(clip).toBeInstanceOf(AnimationClip);
    expect(clip.name).toBe("TestClip");
  });

  it("should create skeleton", () => {
    const skeleton = AnimationFactory.createSkeleton("TestSkeleton");
    expect(skeleton).toBeInstanceOf(Skeleton);
    expect(skeleton.getName()).toBe("TestSkeleton");
  });

  it("should create default animation clip", () => {
    const clip = AnimationFactory.createDefaultAnimationClip("Test");
    expect(clip).toBeInstanceOf(AnimationClip);
    expect(clip.name).toBe("Test");
  });

  it("should create default skeleton", () => {
    const skeleton = AnimationFactory.createDefaultSkeleton();
    expect(skeleton).toBeInstanceOf(Skeleton);
    expect(skeleton.getName()).toBe("DefaultSkeleton");
  });
});
