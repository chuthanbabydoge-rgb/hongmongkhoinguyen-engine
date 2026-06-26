import fs from "node:fs";

export function write(file: string, content: string): void {

    console.log("WRITE ->", file);

    try {

        fs.writeFileSync(file, content, "utf8");

    } catch (err) {

        console.error(err);

    }

}