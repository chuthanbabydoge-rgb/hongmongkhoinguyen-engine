export enum WindowState {
  Normal,
  Minimized,
  Maximized,
  Closed
}

export class EditorWindow {
  private id: string;
  private title: string;
  private icon: string;
  private x: number;
  private y: number;
  private width: number;
  private height: number;
  private visible: boolean;
  private focused: boolean;
  private dockable: boolean;
  private floating: boolean;
  private state: WindowState;

  constructor(id: string, title: string) {
    this.id = id;
    this.title = title;
    this.icon = "";
    this.x = 0;
    this.y = 0;
    this.width = 800;
    this.height = 600;
    this.visible = true;
    this.focused = false;
    this.dockable = true;
    this.floating = false;
    this.state = WindowState.Normal;
  }

  getId(): string {
    return this.id;
  }

  getTitle(): string {
    return this.title;
  }

  setTitle(title: string): void {
    this.title = title;
  }

  getIcon(): string {
    return this.icon;
  }

  setIcon(icon: string): void {
    this.icon = icon;
  }

  getPosition(): { x: number; y: number } {
    return { x: this.x, y: this.y };
  }

  setPosition(x: number, y: number): void {
    this.x = x;
    this.y = y;
  }

  getSize(): { width: number; height: number } {
    return { width: this.width, height: this.height };
  }

  setSize(width: number, height: number): void {
    this.width = width;
    this.height = height;
  }

  isVisible(): boolean {
    return this.visible;
  }

  setVisible(visible: boolean): void {
    this.visible = visible;
  }

  isFocused(): boolean {
    return this.focused;
  }

  setFocused(focused: boolean): void {
    this.focused = focused;
  }

  isDockable(): boolean {
    return this.dockable;
  }

  setDockable(dockable: boolean): void {
    this.dockable = dockable;
  }

  isFloating(): boolean {
    return this.floating;
  }

  setFloating(floating: boolean): void {
    this.floating = floating;
  }

  getState(): WindowState {
    return this.state;
  }

  setState(state: WindowState): void {
    this.state = state;
  }

  render(): void {
  }

  update(): void {
  }

  open(): void {
    this.visible = true;
    this.state = WindowState.Normal;
  }

  close(): void {
    this.visible = false;
    this.state = WindowState.Closed;
  }

  minimize(): void {
    this.state = WindowState.Minimized;
  }

  maximize(): void {
    this.state = WindowState.Maximized;
  }

  restore(): void {
    this.state = WindowState.Normal;
  }

  clone(): EditorWindow {
    const cloned = new EditorWindow(this.id, this.title);
    cloned.setIcon(this.icon);
    cloned.setPosition(this.x, this.y);
    cloned.setSize(this.width, this.height);
    cloned.setVisible(this.visible);
    cloned.setFocused(this.focused);
    cloned.setDockable(this.dockable);
    cloned.setFloating(this.floating);
    cloned.setState(this.state);
    return cloned;
  }
}
