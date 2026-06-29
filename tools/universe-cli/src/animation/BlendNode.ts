import { AnimatorState } from "./AnimatorState.js";
import { BlendTree } from "./BlendTree.js";

export class BlendNode {
  motion: AnimatorState | null;
  threshold: number;
  thresholdY: number;
  position: { x: number; y: number };
  blendTree: BlendTree | null;

  constructor(motion: AnimatorState | null = null, threshold: number = 0) {
    this.motion = motion;
    this.threshold = threshold;
    this.thresholdY = 0;
    this.position = { x: 0, y: 0 };
    this.blendTree = null;
  }

  setMotion(motion: AnimatorState | null): void {
    this.motion = motion;
  }

  getMotion(): AnimatorState | null {
    return this.motion;
  }

  setThreshold(threshold: number): void {
    this.threshold = threshold;
  }

  getThreshold(): number {
    return this.threshold;
  }

  setThresholdY(threshold: number): void {
    this.thresholdY = threshold;
  }

  getThresholdY(): number {
    return this.thresholdY;
  }

  setPosition(x: number, y: number): void {
    this.position = { x, y };
  }

  getPosition(): { x: number; y: number } {
    return { ...this.position };
  }

  setBlendTree(tree: BlendTree): void {
    this.blendTree = tree;
  }

  getBlendTree(): BlendTree | null {
    return this.blendTree;
  }

  clone(): BlendNode {
    const clone = new BlendNode(this.motion ? this.motion.clone() : null, this.threshold);
    clone.thresholdY = this.thresholdY;
    clone.position = { ...this.position };
    clone.blendTree = this.blendTree ? this.blendTree.clone() : null;
    return clone;
  }
}
