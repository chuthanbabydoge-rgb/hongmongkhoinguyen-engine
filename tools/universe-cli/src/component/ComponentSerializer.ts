import { Component } from "./Component.js";

export class ComponentSerializer {
  serialize(component: Component): string {
    return JSON.stringify(component, null, 2);
  }

  deserialize(data: string): Component | null {
    try {
      return JSON.parse(data) as Component;
    } catch (error) {
      console.error(`Failed to deserialize component: ${(error as Error).message}`);
      return null;
    }
  }

  export(component: Component, format: "json" | "binary"): string | Buffer {
    if (format === "json") {
      return this.serialize(component);
    }
    return Buffer.from(this.serialize(component));
  }

  import(data: string | Buffer): Component | null {
    const str = data instanceof Buffer ? data.toString("utf8") : data;
    return this.deserialize(str as string);
  }
}
