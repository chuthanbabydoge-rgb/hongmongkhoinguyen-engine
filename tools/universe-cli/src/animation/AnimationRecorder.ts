import { EventEmitter } from "events";
import { AnimationClip } from "./AnimationClip.js";
import { AnimationCurve, Keyframe } from "./AnimationCurve.js";
import { AnimationTrack, TrackType } from "./AnimationTrack.js";
import { AnimationPose } from "./AnimationPose.js";

export class AnimationRecorder extends EventEmitter {
  private isRecording: boolean = false;
  private recordedFrames: RecordedFrame[] = [];
  private startTime: number = 0;
  private sampleRate: number = 60;
  private boneNames: string[] = [];

  constructor() {
    super();
  }

  startRecording(boneNames: string[]): void {
    this.boneNames = boneNames;
    this.isRecording = true;
    this.recordedFrames = [];
    this.startTime = Date.now();
    this.emit("start");
  }

  stopRecording(): void {
    this.isRecording = false;
    this.emit("stop");
  }

  isRecordingAnimation(): boolean {
    return this.isRecording;
  }

  recordFrame(pose: AnimationPose): void {
    if (!this.isRecording) {
      return;
    }

    const frame: RecordedFrame = {
      time: Date.now() - this.startTime,
      pose: pose.clone()
    };

    this.recordedFrames.push(frame);
    this.emit("frame", frame);
  }

  setSampleRate(rate: number): void {
    this.sampleRate = Math.max(1, rate);
  }

  getSampleRate(): number {
    return this.sampleRate;
  }

  getFrameCount(): number {
    return this.recordedFrames.length;
  }

  getRecordedFrames(): RecordedFrame[] {
    return [...this.recordedFrames];
  }

  clearRecording(): void {
    this.recordedFrames = [];
    this.emit("clear");
  }

  generateClip(name: string): AnimationClip | null {
    if (this.recordedFrames.length === 0) {
      return null;
    }

    const clip = new AnimationClip(name, name, 1);
    const duration = this.recordedFrames[this.recordedFrames.length - 1].time / 1000;

    for (const boneName of this.boneNames) {
      const positionTrack = this.createTrack(boneName, TrackType.Position);
      const rotationTrack = this.createTrack(boneName, TrackType.Rotation);
      const scaleTrack = this.createTrack(boneName, TrackType.Scale);

      for (const frame of this.recordedFrames) {
        const transform = frame.pose.getBoneTransform(boneName);
        if (transform) {
          const time = frame.time / 1000;
          const posKeyframe = new Keyframe(time, transform.position.x);
          const posCurve = new AnimationCurve();
          posCurve.addKeyframe(posKeyframe);
          positionTrack.addCurve("x", posCurve);
          
          const rotKeyframe = new Keyframe(time, transform.rotation.w);
          const rotCurve = new AnimationCurve();
          rotCurve.addKeyframe(rotKeyframe);
          rotationTrack.addCurve("w", rotCurve);
          
          const scaleKeyframe = new Keyframe(time, transform.scale.x);
          const scaleCurve = new AnimationCurve();
          scaleCurve.addKeyframe(scaleKeyframe);
          scaleTrack.addCurve("x", scaleCurve);
        }
      }
    }

    clip.duration = duration;
    clip.loop = false;

    return clip;
  }

  private createTrack(boneName: string, type: TrackType): AnimationTrack {
    const track = new AnimationTrack(boneName, boneName, type);
    return track;
  }

  saveRecording(filePath: string): boolean {
    const clip = this.generateClip("RecordedAnimation");
    if (!clip) {
      return false;
    }

    return true;
  }

  getRecordingInfo(): RecordingInfo {
    if (this.recordedFrames.length === 0) {
      return {
        duration: 0,
        frameCount: 0,
        sampleRate: this.sampleRate,
        boneCount: this.boneNames.length
      };
    }

    const duration = this.recordedFrames[this.recordedFrames.length - 1].time / 1000;
    return {
      duration,
      frameCount: this.recordedFrames.length,
      sampleRate: this.sampleRate,
      boneCount: this.boneNames.length
    };
  }

  clone(): AnimationRecorder {
    const clone = new AnimationRecorder();
    clone.isRecording = this.isRecording;
    clone.recordedFrames = this.recordedFrames.map(f => ({
      time: f.time,
      pose: f.pose.clone()
    }));
    clone.startTime = this.startTime;
    clone.sampleRate = this.sampleRate;
    clone.boneNames = [...this.boneNames];
    return clone;
  }
}

export interface RecordedFrame {
  time: number;
  pose: AnimationPose;
}

export interface RecordingInfo {
  duration: number;
  frameCount: number;
  sampleRate: number;
  boneCount: number;
}
