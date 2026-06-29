import { describe, it, expect } from "vitest";
import { Skeleton } from "../Skeleton.js";
import { Bone } from "../Bone.js";

describe("Skeleton", () => {
  it("should create a skeleton with name", () => {
    const skeleton = new Skeleton("TestSkeleton");
    expect(skeleton.getName()).toBe("TestSkeleton");
  });

  it("should add and retrieve bones", () => {
    const skeleton = new Skeleton("TestSkeleton");
    const bone = new Bone("test_bone");
    skeleton.addBone(bone);
    
    const retrieved = skeleton.getBone("test_bone");
    expect(retrieved).toBeDefined();
    expect(retrieved?.name).toBe("test_bone");
  });

  it("should return bone count", () => {
    const skeleton = new Skeleton("TestSkeleton");
    const bone1 = new Bone("bone1");
    const bone2 = new Bone("bone2");
    skeleton.addBone(bone1);
    skeleton.addBone(bone2);
    
    expect(skeleton.getBoneCount()).toBe(2);
  });

  it("should clone skeleton", () => {
    const skeleton = new Skeleton("TestSkeleton");
    const bone = new Bone("test_bone");
    skeleton.addBone(bone);
    
    const clone = skeleton.clone();
    expect(clone.getName()).toBe(skeleton.getName());
    expect(clone.getBoneCount()).toBe(skeleton.getBoneCount());
  });
});
