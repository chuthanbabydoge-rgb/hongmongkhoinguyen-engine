import { AssetDatabaseEntry } from "./AssetAPI.js";
import fs from "node:fs";
import path from "node:path";

export class AssetDatabase {
  private entries = new Map<string, AssetDatabaseEntry>();
  private dbPath: string;

  constructor(dbPath: string) {
    this.dbPath = dbPath;
    this.load();
  }

  add(entry: AssetDatabaseEntry): void {
    this.entries.set(entry.id, entry);
    this.save();
  }

  remove(id: string): void {
    this.entries.delete(id);
    this.save();
  }

  update(id: string, metadata: unknown): void {
    const entry = this.entries.get(id);
    if (entry) {
      entry.metadata = metadata;
      this.save();
    }
  }

  find(id: string): AssetDatabaseEntry | undefined {
    return this.entries.get(id);
  }

  query(predicate: (entry: AssetDatabaseEntry) => boolean): AssetDatabaseEntry[] {
    return Array.from(this.entries.values()).filter(predicate);
  }

  save(): void {
    const data = Array.from(this.entries.values());
    fs.mkdirSync(path.dirname(this.dbPath), { recursive: true });
    fs.writeFileSync(this.dbPath, JSON.stringify(data, null, 2));
  }

  load(): void {
    if (fs.existsSync(this.dbPath)) {
      const content = fs.readFileSync(this.dbPath, "utf8");
      const data = JSON.parse(content) as AssetDatabaseEntry[];
      for (const entry of data) {
        this.entries.set(entry.id, entry);
      }
    }
  }

  rebuild(): void {
    this.entries.clear();
    this.save();
  }
}
