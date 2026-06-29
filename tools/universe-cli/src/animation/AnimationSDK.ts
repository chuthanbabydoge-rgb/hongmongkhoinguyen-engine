import { Animation } from "./Animation.js";
import { AnimationClip } from "./AnimationClip.js";
import { AnimationClipLibrary } from "./AnimationClipLibrary.js";
import { AnimationCurve, Keyframe, CurveType } from "./AnimationCurve.js";
import { AnimationEvent, AnimationEventType } from "./AnimationEvent.js";
import { AnimationTrack, TrackType } from "./AnimationTrack.js";
import { AnimationChannel } from "./AnimationChannel.js";
import { Animator } from "./Animator.js";
import { AnimatorController } from "./AnimatorController.js";
import { AnimatorState, AnimatorStateType } from "./AnimatorState.js";
import { AnimatorTransition, TransitionInterruptSource } from "./AnimatorTransition.js";
import { AnimatorParameter, AnimatorParameterType } from "./AnimatorParameter.js";
import { AnimationLayer, LayerBlendingMode, LayerType } from "./AnimationLayer.js";
import { AvatarMask, HumanBodyPart } from "./AvatarMask.js";
import { AnimationGraph } from "./AnimationGraph.js";
import { AnimationNode, AnimationNodeType } from "./AnimationNode.js";
import { BlendTree, BlendType } from "./BlendTree.js";
import { BlendNode } from "./BlendNode.js";
import { AnimationStateMachine } from "./AnimationStateMachine.js";
import { AnimationStateMachineBuilder } from "./AnimationStateMachineBuilder.js";
import { AnimationPose, BoneTransform } from "./AnimationPose.js";
import { AnimationLogger, AnimationLogLevel } from "./AnimationLogger.js";
import { Skeleton } from "./Skeleton.js";
import { Bone } from "./Bone.js";
import { BoneHierarchy } from "./BoneHierarchy.js";
import { Avatar, AvatarType } from "./Avatar.js";
import { IKSolver, IKType } from "./IKSolver.js";
import { FABRIK } from "./FABRIK.js";
import { CCD } from "./CCD.js";
import { TwoBoneIK } from "./TwoBoneIK.js";
import { RootMotion } from "./RootMotion.js";
import { MotionExtractor } from "./RootMotion.js";
import { AnimationRetarget, RetargetingMode } from "./AnimationRetarget.js";
import { AnimationCompression, CompressionType } from "./AnimationCompression.js";
import { AnimationStreaming, StreamingMode } from "./AnimationStreaming.js";
import { AnimationMixer, BlendMode } from "./AnimationMixer.js";
import { PoseCache } from "./PoseCache.js";
import { AnimationPlayer } from "./AnimationPlayer.js";
import { AnimationRecorder } from "./AnimationRecorder.js";
import { AnimationImporter, ImportFormat } from "./AnimationImporter.js";
import { AnimationExporter, ExportFormat } from "./AnimationExporter.js";
import { AnimationLoader } from "./AnimationLoader.js";
import { AnimationSerializer, SerializationFormat } from "./AnimationSerializer.js";
import { AnimationFactory } from "./AnimationFactory.js";
import { AnimationRegistry } from "./AnimationRegistry.js";
import { AnimationManager } from "./AnimationManager.js";
import { AnimationContext } from "./AnimationContext.js";
import { AnimationValidator, ValidationSeverity } from "./AnimationValidator.js";

export class AnimationSDK {
  private static instance: AnimationSDK;
  private manager: AnimationManager;
  private logger: AnimationLogger;

  private constructor() {
    this.manager = AnimationManager.getInstance();
    this.logger = new AnimationLogger();
  }

  static getInstance(): AnimationSDK {
    if (!AnimationSDK.instance) {
      AnimationSDK.instance = new AnimationSDK();
    }
    return AnimationSDK.instance;
  }

  getManager(): AnimationManager {
    return this.manager;
  }

  getLogger(): AnimationLogger {
    return this.logger;
  }

  initialize(): void {
    this.logger.info("Animation SDK initialized");
  }

  shutdown(): void {
    this.manager.shutdown();
    this.logger.info("Animation SDK shutdown");
  }

  getVersion(): string {
    return "1.0.0";
  }
}

export {
  Animation,
  AnimationClip,
  AnimationClipLibrary,
  AnimationCurve,
  Keyframe,
  CurveType,
  AnimationEvent,
  AnimationEventType,
  AnimationTrack,
  TrackType,
  AnimationChannel,
  Animator,
  AnimatorController,
  AnimatorState,
  AnimatorStateType,
  AnimatorTransition,
  TransitionInterruptSource,
  AnimatorParameter,
  AnimatorParameterType,
  AnimationLayer,
  LayerBlendingMode,
  LayerType,
  AvatarMask,
  HumanBodyPart,
  AnimationGraph,
  AnimationNode,
  AnimationNodeType,
  BlendTree,
  BlendType,
  BlendNode,
  AnimationStateMachine,
  AnimationStateMachineBuilder,
  AnimationPose,
  BoneTransform,
  AnimationLogger,
  AnimationLogLevel,
  Skeleton,
  Bone,
  BoneHierarchy,
  Avatar,
  AvatarType,
  IKSolver,
  IKType,
  FABRIK,
  CCD,
  TwoBoneIK,
  RootMotion,
  MotionExtractor,
  AnimationRetarget,
  RetargetingMode,
  AnimationCompression,
  CompressionType,
  AnimationStreaming,
  StreamingMode,
  AnimationMixer,
  BlendMode,
  PoseCache,
  AnimationPlayer,
  AnimationRecorder,
  AnimationImporter,
  ImportFormat,
  AnimationExporter,
  ExportFormat,
  AnimationLoader,
  AnimationSerializer,
  SerializationFormat,
  AnimationFactory,
  AnimationRegistry,
  AnimationManager,
  AnimationContext,
  AnimationValidator,
  ValidationSeverity
};
