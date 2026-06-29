import { Animation, AnimationType } from "./Animation.js";
import { AnimationClip } from "./AnimationClip.js";
import { AnimationCurve } from "./AnimationCurve.js";
import { AnimationTrack, TrackType } from "./AnimationTrack.js";
import { Animator } from "./Animator.js";
import { AnimatorController } from "./AnimatorController.js";
import { AnimatorState, AnimatorStateType } from "./AnimatorState.js";
import { Skeleton } from "./Skeleton.js";
import { Avatar, AvatarType } from "./Avatar.js";
import { AnimationPose } from "./AnimationPose.js";

export class AnimationFactory {
  static createAnimation(id: string, name: string, duration: number): Animation {
    return new Animation(id, name, AnimationType.Clip, duration);
  }

  static createAnimationClip(
    id: string,
    name: string,
    duration: number,
    frameRate: number = 30
  ): AnimationClip {
    return new AnimationClip(id, name, duration, frameRate, "loop" as any);
  }

  static createAnimationCurve(): AnimationCurve {
    return new AnimationCurve();
  }

  static createAnimationTrack(name: string, path: string, type: TrackType): AnimationTrack {
    return new AnimationTrack(name, path, type);
  }

  static createAnimator(): Animator {
    return new Animator(new AnimatorController());
  }

  static createAnimatorController(): AnimatorController {
    return new AnimatorController();
  }

  static createAnimatorState(name: string): AnimatorState {
    return new AnimatorState(name, AnimatorStateType.Idle);
  }

  static createSkeleton(name: string): Skeleton {
    return new Skeleton(name);
  }

  static createAvatar(type: AvatarType): Avatar {
    return new Avatar(type);
  }

  static createAnimationPose(): AnimationPose {
    return new AnimationPose();
  }

  static createDefaultAnimationClip(name: string): AnimationClip {
    const clip = new AnimationClip("default_" + name, name, 1, 30, "loop" as any);
    return clip;
  }

  static createDefaultSkeleton(): Skeleton {
    return new Skeleton("DefaultSkeleton");
  }

  static createDefaultAvatar(): Avatar {
    return new Avatar(AvatarType.Humanoid);
  }
}
