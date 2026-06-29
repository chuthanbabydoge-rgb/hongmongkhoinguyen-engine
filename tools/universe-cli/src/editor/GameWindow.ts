import { EditorWindow } from "./EditorWindow.js";

export enum PlayState {
  Stopped,
  Playing,
  Paused
}

export class GameWindow extends EditorWindow {
  private playState: PlayState;
  private resolution: { width: number; height: number };
  private aspectRatio: string;
  private fullscreen: boolean;
  private showStatistics: boolean;

  constructor() {
    super("game", "Game");
    this.playState = PlayState.Stopped;
    this.resolution = { width: 1920, height: 1080 };
    this.aspectRatio = "16:9";
    this.fullscreen = false;
    this.showStatistics = true;
  }

  getPlayState(): PlayState {
    return this.playState;
  }

  setPlayState(state: PlayState): void {
    this.playState = state;
  }

  play(): void {
    this.playState = PlayState.Playing;
  }

  pause(): void {
    this.playState = PlayState.Paused;
  }

  stop(): void {
    this.playState = PlayState.Stopped;
  }

  step(): void {
    if (this.playState === PlayState.Paused) {
    }
  }

  getResolution(): { width: number; height: number } {
    return this.resolution;
  }

  setResolution(width: number, height: number): void {
    this.resolution = { width, height };
  }

  getAspectRatio(): string {
    return this.aspectRatio;
  }

  setAspectRatio(ratio: string): void {
    this.aspectRatio = ratio;
  }

  isFullscreen(): boolean {
    return this.fullscreen;
  }

  setFullscreen(fullscreen: boolean): void {
    this.fullscreen = fullscreen;
  }

  toggleFullscreenMode(): void {
    this.fullscreen = !this.fullscreen;
  }

  isShowStatistics(): boolean {
    return this.showStatistics;
  }

  setShowStatistics(show: boolean): void {
    this.showStatistics = show;
  }

  toggleStatistics(): void {
    this.showStatistics = !this.showStatistics;
  }

  render(): void {
  }

  clone(): GameWindow {
    const cloned = new GameWindow();
    cloned.setPlayState(this.playState);
    cloned.setResolution(this.resolution.width, this.resolution.height);
    cloned.setAspectRatio(this.aspectRatio);
    cloned.setFullscreen(this.fullscreen);
    cloned.setShowStatistics(this.showStatistics);
    return cloned;
  }
}
