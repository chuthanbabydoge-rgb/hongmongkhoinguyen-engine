import fs from "node:fs";

export function mkdir(dir: string): void {

    console.log("MKDIR ->", dir);

    fs.mkdirSync(dir, {
        recursive: true
    });

}