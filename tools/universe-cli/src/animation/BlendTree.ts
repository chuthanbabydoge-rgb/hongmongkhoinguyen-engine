import { BlendNode } from "./BlendNode.js";
import { AnimatorState } from "./AnimatorState.js";

export enum BlendType {
  OneDimensional = "1d",
  TwoDimensional = "2d",
  Directional = "directional",
  FreeformCartesian = "freeform_cartesian",
  FreeformDirectional = "freeform_directional",
  Nested = "nested"
}

export class BlendTree {
  private name: string;
  private type: BlendType;
  private blendParameter: string;
  private blendParameterY: string;
  private children: BlendNode[] = [];
  private minThreshold: number;
  private maxThreshold: number;

  constructor(name: string, type: BlendType = BlendType.OneDimensional) {
    this.name = name;
    this.type = type;
    this.blendParameter = "Blend";
    this.blendParameterY = "BlendY";
    this.children = [];
    this.minThreshold = 0;
    this.maxThreshold = 1;
  }

  setName(name: string): void {
    this.name = name;
  }

  getName(): string {
    return this.name;
  }

  setType(type: BlendType): void {
    this.type = type;
  }

  getType(): BlendType {
    return this.type;
  }

  setBlendParameter(parameter: string): void {
    this.blendParameter = parameter;
  }

  getBlendParameter(): string {
    return this.blendParameter;
  }

  setBlendParameterY(parameter: string): void {
    this.blendParameterY = parameter;
  }

  getBlendParameterY(): string {
    return this.blendParameterY;
  }

  addChild(child: BlendNode): void {
    this.children.push(child);
    this.updateThresholds();
  }

  removeChild(index: number): void {
    if (index >= 0 && index < this.children.length) {
      this.children.splice(index, 1);
      this.updateThresholds();
    }
  }

  getChildren(): BlendNode[] {
    return [...this.children];
  }

  setMinThreshold(min: number): void {
    this.minThreshold = min;
  }

  getMinThreshold(): number {
    return this.minThreshold;
  }

  setMaxThreshold(max: number): void {
    this.maxThreshold = max;
  }

  getMaxThreshold(): number {
    return this.maxThreshold;
  }

  private updateThresholds(): void {
    if (this.children.length === 0) {
      this.minThreshold = 0;
      this.maxThreshold = 1;
      return;
    }

    const thresholds = this.children.map(c => c.threshold);
    this.minThreshold = Math.min(...thresholds);
    this.maxThreshold = Math.max(...thresholds);
  }

  evaluate(blendValue: number, blendValueY: number = 0): AnimatorState | null {
    if (this.children.length === 0) {
      return null;
    }

    if (this.children.length === 1) {
      return this.children[0].motion;
    }

    switch (this.type) {
      case BlendType.OneDimensional:
        return this.evaluate1D(blendValue);
      case BlendType.TwoDimensional:
        return this.evaluate2D(blendValue, blendValueY);
      case BlendType.Directional:
        return this.evaluateDirectional(blendValue);
      case BlendType.FreeformCartesian:
        return this.evaluateFreeformCartesian(blendValue, blendValueY);
      case BlendType.FreeformDirectional:
        return this.evaluateFreeformDirectional(blendValue, blendValueY);
      case BlendType.Nested:
        return this.evaluateNested(blendValue);
      default:
        return this.children[0].motion;
    }
  }

  private evaluate1D(blendValue: number): AnimatorState | null {
    const sorted = [...this.children].sort((a, b) => a.threshold - b.threshold);
    
    for (let i = 0; i < sorted.length - 1; i++) {
      const lower = sorted[i];
      const upper = sorted[i + 1];
      
      if (blendValue >= lower.threshold && blendValue <= upper.threshold) {
        const t = (blendValue - lower.threshold) / (upper.threshold - lower.threshold);
        return this.blendStates(lower.motion, upper.motion, t);
      }
    }

    return blendValue < sorted[0].threshold 
      ? sorted[0].motion 
      : sorted[sorted.length - 1].motion;
  }

  private evaluate2D(x: number, y: number): AnimatorState | null {
    let closest: BlendNode | null = null;
    let closestDist = Infinity;

    for (const child of this.children) {
      const dx = x - child.threshold;
      const dy = y - (child.thresholdY || 0);
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < closestDist) {
        closestDist = dist;
        closest = child;
      }
    }

    return closest?.motion || null;
  }

  private evaluateDirectional(angle: number): AnimatorState | null {
    const normalizedAngle = ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    
    let closest: BlendNode | null = null;
    let closestDist = Infinity;

    for (const child of this.children) {
      const diff = Math.abs(normalizedAngle - child.threshold);
      const dist = Math.min(diff, 2 * Math.PI - diff);
      
      if (dist < closestDist) {
        closestDist = dist;
        closest = child;
      }
    }

    return closest?.motion || null;
  }

  private evaluateFreeformCartesian(x: number, y: number): AnimatorState | null {
    return this.evaluate2D(x, y);
  }

  private evaluateFreeformDirectional(x: number, y: number): AnimatorState | null {
    const angle = Math.atan2(y, x);
    return this.evaluateDirectional(angle);
  }

  private evaluateNested(blendValue: number): AnimatorState | null {
    return this.evaluate1D(blendValue);
  }

  private blendStates(state1: AnimatorState | null, state2: AnimatorState | null, t: number): AnimatorState | null {
    if (!state1) return state2;
    if (!state2) return state1;
    
    const blended = new AnimatorState("blended", state1.type);
    blended.setMotion(state2.motion);
    blended.setSpeed(state1.getSpeed() * (1 - t) + state2.getSpeed() * t);
    return blended;
  }

  clone(): BlendTree {
    const clone = new BlendTree(this.name, this.type);
    clone.blendParameter = this.blendParameter;
    clone.blendParameterY = this.blendParameterY;
    clone.minThreshold = this.minThreshold;
    clone.maxThreshold = this.maxThreshold;
    clone.children = this.children.map(c => c.clone());
    return clone;
  }
}
