import { EditorCamera } from "./EditorCamera.js";

export interface ViewportRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class Viewport {
  private id: string;
  private camera: EditorCamera;
  private rect: ViewportRect;
  private showGrid: boolean;
  private showAxis: boolean;
  private showSkybox: boolean;

  constructor(id: string, camera: EditorCamera) {
    this.id = id;
    this.camera = camera;
    this.rect = { x: 0, y: 0, width: 800, height: 600 };
    this.showGrid = true;
    this.showAxis = true;
    this.showSkybox = true;
  }

  getId(): string {
    return this.id;
  }

  getCamera(): EditorCamera {
    return this.camera;
  }

  setCamera(camera: EditorCamera): void {
    this.camera = camera;
  }

  getRect(): ViewportRect {
    return this.rect;
  }

  setRect(rect: ViewportRect): void {
    this.rect = rect;
  }

  setSize(width: number, height: number): void {
    this.rect.width = width;
    this.rect.height = height;
  }

  setPosition(x: number, y: number): void {
    this.rect.x = x;
    this.rect.y = y;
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

  render(): void {
  }

  clone(): Viewport {
    const cloned = new Viewport(this.id, this.camera.clone());
    cloned.setRect({ ...this.rect });
    cloned.setShowGrid(this.showGrid);
    cloned.setShowAxis(this.showAxis);
    cloned.setShowSkybox(this.showSkybox);
    return cloned;
  }
}
