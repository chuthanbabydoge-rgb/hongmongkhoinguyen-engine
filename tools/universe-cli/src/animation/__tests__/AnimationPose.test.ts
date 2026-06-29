import { describe, it, expect } from "vitest";
import { AnimationPose, BoneTransform } from "../AnimationPose.js";

describe("AnimationPose", () => {
  it("should create an empty animation pose", () => {
    const pose = new AnimationPose();
    expect(pose.getBoneTransforms().size).toBe(0);
  });

  it("should set and get bone transforms", () => {
    const pose = new AnimationPose();
    const transform = new BoneTransform();
    transform.position = { x: 1, y: 2, z: 3 };
    pose.setBoneTransform("test_bone", transform);
    
    const retrieved = pose.getBoneTransform("test_bone");
    expect(retrieved).toBeDefined();
    expect(retrieved?.position.x).toBe(1);
  });

  it("should blend two poses", () => {
    const pose1 = new AnimationPose();
    const transform1 = new BoneTransform();
    transform1.position = { x: 0, y: 0, z: 0 };
    pose1.setBoneTransform("test_bone", transform1);

    const pose2 = new AnimationPose();
    const transform2 = new BoneTransform();
    transform2.position = { x: 10, y: 10, z: 10 };
    pose2.setBoneTransform("test_bone", transform2);

    const blended = pose1.blend(pose2, 0.5);
    const blendedTransform = blended.getBoneTransform("test_bone");
    expect(blendedTransform?.position.x).toBe(5);
  });

  it("should clone animation pose", () => {
    const pose = new AnimationPose();
    const transform = new BoneTransform();
    transform.position = { x: 1, y: 2, z: 3 };
    pose.setBoneTransform("test_bone", transform);

    const clone = pose.clone();
    expect(clone.getBoneTransform("test_bone")?.position.x).toBe(1);
  });
});
