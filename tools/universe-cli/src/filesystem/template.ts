import fs from "node:fs";

export function loadTemplate(file: string): string {
    return fs.readFileSync(file, "utf8");
}