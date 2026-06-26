import fs from "node:fs";
export function loadTemplate(file) {
    return fs.readFileSync(file, "utf8");
}
