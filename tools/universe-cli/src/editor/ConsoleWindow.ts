import { EditorWindow } from "./EditorWindow.js";
import { LogLevel, LogEntry } from "./EditorLogger.js";

export class ConsoleWindow extends EditorWindow {
  private logs: LogEntry[];
  private minLevel: LogLevel;
  private searchQuery: string;
  private collapsed: boolean;

  constructor() {
    super("console", "Console");
    this.logs = [];
    this.minLevel = LogLevel.Info;
    this.searchQuery = "";
    this.collapsed = false;
  }

  addLog(entry: LogEntry): void {
    this.logs.push(entry);
  }

  getLogs(): LogEntry[] {
    return this.logs;
  }

  getLogsByLevel(level: LogLevel): LogEntry[] {
    return this.logs.filter(log => log.level === level);
  }

  getMinLevel(): LogLevel {
    return this.minLevel;
  }

  setMinLevel(level: LogLevel): void {
    this.minLevel = level;
  }

  setSearchQuery(query: string): void {
    this.searchQuery = query;
  }

  getSearchQuery(): string {
    return this.searchQuery;
  }

  getFilteredLogs(): LogEntry[] {
    let filtered = this.logs.filter(log => log.level >= this.minLevel);

    if (this.searchQuery) {
      const lowerQuery = this.searchQuery.toLowerCase();
      filtered = filtered.filter(log =>
        log.message.toLowerCase().includes(lowerQuery)
      );
    }

    return filtered;
  }

  isCollapsed(): boolean {
    return this.collapsed;
  }

  setCollapsed(collapsed: boolean): void {
    this.collapsed = collapsed;
  }

  toggleCollapse(): void {
    this.collapsed = !this.collapsed;
  }

  clear(): void {
    this.logs = [];
  }

  clearErrors(): void {
    this.logs = this.logs.filter(log => log.level !== LogLevel.Error);
  }

  clearWarnings(): void {
    this.logs = this.logs.filter(log => log.level !== LogLevel.Warning);
  }

  render(): void {
  }

  clone(): ConsoleWindow {
    const cloned = new ConsoleWindow();
    cloned.logs = this.logs.map(log => ({ ...log }));
    cloned.setMinLevel(this.minLevel);
    cloned.setSearchQuery(this.searchQuery);
    cloned.setCollapsed(this.collapsed);
    return cloned;
  }
}
