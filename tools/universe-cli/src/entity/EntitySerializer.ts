import { Entity } from "./Entity.js";

export class EntitySerializer {
  serialize(entity: Entity): string {
    return JSON.stringify(entity, null, 2);
  }

  deserialize(data: string): Entity | null {
    try {
      return JSON.parse(data) as Entity;
    } catch (error) {
      console.error(`Failed to deserialize entity: ${(error as Error).message}`);
      return null;
    }
  }

  export(entity: Entity, format: "json" | "binary"): string | Buffer {
    if (format === "json") {
      return this.serialize(entity);
    }
    return Buffer.from(this.serialize(entity));
  }

  import(data: string | Buffer): Entity | null {
    const str = data instanceof Buffer ? data.toString("utf8") : data;
    return this.deserialize(str as string);
  }
}
