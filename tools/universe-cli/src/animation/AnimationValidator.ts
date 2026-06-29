import { AnimationClip } from "./AnimationClip.js";
import { AnimationCurve } from "./AnimationCurve.js";
import { Skeleton } from "./Skeleton.js";
import { Avatar } from "./Avatar.js";
import { AnimationPose } from "./AnimationPose.js";

export enum ValidationSeverity {
  Error = "error",
  Warning = "warning",
  Info = "info"
}

export class AnimationValidator {
  private errors: ValidationError[] = [];

  validateClip(clip: AnimationClip): ValidationResult {
    this.errors = [];

    if (clip.duration <= 0) {
      this.addError("Animation duration must be positive", ValidationSeverity.Error);
    }

    if (clip.getFrameRate() <= 0) {
      this.addError("Frame rate must be positive", ValidationSeverity.Error);
    }

    const curves = clip.getCurves();
    if (curves.size === 0) {
      this.addError("Animation clip has no curves", ValidationSeverity.Warning);
    }

    for (const [property, curve] of curves) {
      this.validateCurve(curve, property);
    }

    return this.createResult();
  }

  validateCurve(curve: AnimationCurve, property: string): ValidationResult {
    this.errors = [];

    const keyframes = curve.getKeyframes();
    if (keyframes.length === 0) {
      this.addError(`Curve '${property}' has no keyframes`, ValidationSeverity.Error);
    }

    if (keyframes.length === 1) {
      this.addError(`Curve '${property}' has only one keyframe`, ValidationSeverity.Warning);
    }

    for (let i = 0; i < keyframes.length - 1; i++) {
      if (keyframes[i].time > keyframes[i + 1].time) {
        this.addError(`Curve '${property}' has out-of-order keyframes`, ValidationSeverity.Error);
      }
    }

    return this.createResult();
  }

  validateSkeleton(skeleton: Skeleton): ValidationResult {
    this.errors = [];

    if (skeleton.getBoneCount() === 0) {
      this.addError("Skeleton has no bones", ValidationSeverity.Error);
    }

    const bones = skeleton.getBones();
    for (const bone of bones) {
      if (!bone.name || bone.name.trim() === "") {
        this.addError("Skeleton has bone with empty name", ValidationSeverity.Error);
      }
    }

    return this.createResult();
  }

  validateAvatar(avatar: Avatar): ValidationResult {
    this.errors = [];

    if (!avatar.getName() || avatar.getName().trim() === "") {
      this.addError("Avatar has empty name", ValidationSeverity.Error);
    }

    if (!avatar.getSkeleton()) {
      this.addError("Avatar has no skeleton", ValidationSeverity.Error);
    }

    return this.createResult();
  }

  validatePose(pose: AnimationPose, skeleton: Skeleton): ValidationResult {
    this.errors = [];

    const boneTransforms = pose.getBoneTransforms();
    if (boneTransforms.size === 0) {
      this.addError("Pose has no bone transforms", ValidationSeverity.Warning);
    }

    for (const boneName of boneTransforms.keys()) {
      if (!skeleton.getBone(boneName)) {
        this.addError(`Pose contains transform for unknown bone: ${boneName}`, ValidationSeverity.Warning);
      }
    }

    return this.createResult();
  }

  private addError(message: string, severity: ValidationSeverity): void {
    this.errors.push({
      message,
      severity,
      timestamp: Date.now()
    });
  }

  private createResult(): ValidationResult {
    return {
      isValid: this.errors.filter(e => e.severity === ValidationSeverity.Error).length === 0,
      errors: [...this.errors]
    };
  }

  clearErrors(): void {
    this.errors = [];
  }
}

export interface ValidationError {
  message: string;
  severity: ValidationSeverity;
  timestamp: number;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
