import { World } from "./World.js";

export class WorldSerializer {
  serialize(world: World): string {
    return JSON.stringify(world, null, 2);
  }

  deserialize(data: string): World | null {
    try {
      return JSON.parse(data) as World;
    } catch (error) {
      console.error(`Failed to deserialize world: ${(error as Error).message}`);
      return null;
    }
  }

  export(world: World, format: "json" | "binary"): string | Buffer {
    if (format === "json") {
      return this.serialize(world);
    }
    return Buffer.from(this.serialize(world));
  }

  import(data: string | Buffer): World | null {
    const str = data instanceof Buffer ? data.toString("utf8") : data;
    return this.deserialize(str as string);
  }
}
