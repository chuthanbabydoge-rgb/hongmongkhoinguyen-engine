import { AnimatorState } from "./AnimatorState.js";
import { BlendTree } from "./BlendTree.js";

export enum AnimationNodeType {
  State = "state",
  Blend = "blend",
  Layer = "layer",
  IK = "ik",
  Output = "output",
  Transition = "transition",
  Custom = "custom"
}

export class AnimationNode {
  id: string;
  name: string;
  type: AnimationNodeType;
  position: { x: number; y: number };
  inputs: AnimationNode[] = [];
  outputs: AnimationNode[] = [];
  state: AnimatorState | null = null;
  blendTree: BlendTree | null = null;

  constructor(id: string, name: string, type: AnimationNodeType) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.position = { x: 0, y: 0 };
  }

  setPosition(x: number, y: number): void {
    this.position = { x, y };
  }

  getPosition(): { x: number; y: number } {
    return { ...this.position };
  }

  addInput(node: AnimationNode): void {
    if (!this.inputs.includes(node)) {
      this.inputs.push(node);
      node.outputs.push(this);
    }
  }

  removeInput(node: AnimationNode): void {
    const index = this.inputs.indexOf(node);
    if (index !== -1) {
      this.inputs.splice(index, 1);
      const outputIndex = node.outputs.indexOf(this);
      if (outputIndex !== -1) {
        node.outputs.splice(outputIndex, 1);
      }
    }
  }

  getInputs(): AnimationNode[] {
    return [...this.inputs];
  }

  getOutputs(): AnimationNode[] {
    return [...this.outputs];
  }

  setState(state: AnimatorState): void {
    this.state = state;
  }

  getState(): AnimatorState | null {
    return this.state;
  }

  setBlendTree(tree: BlendTree): void {
    this.blendTree = tree;
  }

  getBlendTree(): BlendTree | null {
    return this.blendTree;
  }

  evaluate(deltaTime: number): unknown {
    switch (this.type) {
      case AnimationNodeType.State:
        return this.state ? this.state : null;
      case AnimationNodeType.Blend:
        return this.blendTree ? this.blendTree.evaluate(deltaTime) : null;
      case AnimationNodeType.Output:
        return this.evaluateOutput();
      default:
        return null;
    }
  }

  private evaluateOutput(): unknown {
    if (this.inputs.length === 0) {
      return null;
    }
    return this.inputs[0].evaluate(0);
  }

  clone(): AnimationNode {
    const clone = new AnimationNode(this.id, this.name, this.type);
    clone.position = { ...this.position };
    clone.state = this.state ? this.state.clone() : null;
    clone.blendTree = this.blendTree ? this.blendTree.clone() : null;
    return clone;
  }
}
