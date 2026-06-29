import { ECSWorld } from "./ECS.js";

export class ECSSerializer {
  serialize(world: ECSWorld): string {
    return JSON.stringify(world, null, 2);
  }

  deserialize(data: string): ECSWorld | null {
    try {
      return JSON.parse(data) as ECSWorld;
    } catch (error) {
      console.error(`Failed to deserialize ECS world: ${(error as Error).message}`);
      return null;
    }
  }

  export(world: ECSWorld, format: "json" | "binary"): string | Buffer {
    if (format === "json") {
      return this.serialize(world);
    }
    return Buffer.from(this.serialize(world));
  }

  import(data: string | Buffer): ECSWorld | null {
    const str = data instanceof Buffer ? data.toString("utf8") : data;
    return this.deserialize(str as string);
  }
}
