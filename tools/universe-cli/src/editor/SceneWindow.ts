import { EditorWindow } from "./EditorWindow.js";

export enum CameraMode {
  Orbit,
  Fly
}

export enum ViewMode {
  Shaded,
  Wireframe,
  Textured
}

export class SceneWindow extends EditorWindow {
  private cameraMode: CameraMode;
  private viewMode: ViewMode;
  private showGrid: boolean;
  private showAxis: boolean;
  private showSkybox: boolean;
  private showFrustum: boolean;
  private zoom: number;

  constructor() {
    super("scene", "Scene");
    this.cameraMode = CameraMode.Orbit;
    this.viewMode = ViewMode.Shaded;
    this.showGrid = true;
    this.showAxis = true;
    this.showSkybox = true;
    this.showFrustum = false;
    this.zoom = 1.0;
  }

  getCameraMode(): CameraMode {
    return this.cameraMode;
  }

  setCameraMode(mode: CameraMode): void {
    this.cameraMode = mode;
  }

  getViewMode(): ViewMode {
    return this.viewMode;
  }

  setViewMode(mode: ViewMode): void {
    this.viewMode = mode;
  }

  isShowGrid(): boolean {
    return this.showGrid;
  }

  setShowGrid(show: boolean): void {
    this.showGrid = show;
  }

  isShowAxis(): boolean {
    return this.showAxis;
  }

  setShowAxis(show: boolean): void {
    this.showAxis = show;
  }

  isShowSkybox(): boolean {
    return this.showSkybox;
  }

  setShowSkybox(show: boolean): void {
    this.showSkybox = show;
  }

  isShowFrustum(): boolean {
    return this.showFrustum;
  }

  setShowFrustum(show: boolean): void {
    this.showFrustum = show;
  }

  getZoom(): number {
    return this.zoom;
  }

  setZoom(zoom: number): void {
    this.zoom = zoom;
  }

  pan(dx: number, dy: number): void {
  }

  orbit(deltaX: number, deltaY: number): void {
  }

  zoomIn(): void {
    this.zoom *= 0.9;
  }

  zoomOut(): void {
    this.zoom *= 1.1;
  }

  resetView(): void {
    this.zoom = 1.0;
  }

  render(): void {
  }

  clone(): SceneWindow {
    const cloned = new SceneWindow();
    cloned.setCameraMode(this.cameraMode);
    cloned.setViewMode(this.viewMode);
    cloned.setShowGrid(this.showGrid);
    cloned.setShowAxis(this.showAxis);
    cloned.setShowSkybox(this.showSkybox);
    cloned.setShowFrustum(this.showFrustum);
    cloned.setZoom(this.zoom);
    return cloned;
  }
}
