import { createPhysicsId } from "./Physics.js";

export enum ColliderType {
  Box = "box",
  Sphere = "sphere",
  Capsule = "capsule",
  Mesh = "mesh",
  ConvexMesh = "convexMesh",
  Terrain = "terrain",
  Cylinder = "cylinder",
  Plane = "plane",
  Compound = "compound"
}

export interface Collider {
  id: string;
  type: ColliderType;
  isTrigger: boolean;
  material: string;
  layer: number;
  offset: [number, number, number];
  bounds: [number, number, number, number, number, number]; // min x, min y, min z, max x, max y, max z
}

export class ColliderBuilder {
  private collider: Partial<Collider> = {
    type: ColliderType.Box,
    isTrigger: false,
    material: "default",
    layer: 0,
    offset: [0, 0, 0],
    bounds: [0, 0, 0, 1, 1, 1]
  };

  setType(type: ColliderType): this {
    this.collider.type = type;
    return this;
  }

  setTrigger(isTrigger: boolean): this {
    this.collider.isTrigger = isTrigger;
    return this;
  }

  setMaterial(material: string): this {
    this.collider.material = material;
    return this;
  }

  setLayer(layer: number): this {
    this.collider.layer = layer;
    return this;
  }

  setOffset(offset: [number, number, number]): this {
    this.collider.offset = offset;
    return this;
  }

  setBounds(bounds: [number, number, number, number, number, number]): this {
    this.collider.bounds = bounds;
    return this;
  }

  build(): Collider {
    return {
      id: createPhysicsId(),
      type: this.collider.type!,
      isTrigger: this.collider.isTrigger!,
      material: this.collider.material!,
      layer: this.collider.layer!,
      offset: this.collider.offset!,
      bounds: this.collider.bounds!
    };
  }
}

export class BoxColliderBuilder extends ColliderBuilder {
  private size: [number, number, number] = [1, 1, 1];

  setSize(size: [number, number, number]): this {
    this.size = size;
    this.setType(ColliderType.Box);
    this.setBounds([
      -size[0] / 2, -size[1] / 2, -size[2] / 2,
      size[0] / 2, size[1] / 2, size[2] / 2
    ]);
    return this;
  }

  build(): Collider {
    return super.build();
  }
}

export class SphereColliderBuilder extends ColliderBuilder {
  private radius = 0.5;

  setRadius(radius: number): this {
    this.radius = radius;
    this.setType(ColliderType.Sphere);
    this.setBounds([
      -radius, -radius, -radius,
      radius, radius, radius
    ]);
    return this;
  }

  build(): Collider {
    return super.build();
  }
}

export class CapsuleColliderBuilder extends ColliderBuilder {
  private radius = 0.5;
  private height = 1.0;

  setRadius(radius: number): this {
    this.radius = radius;
    this.setType(ColliderType.Capsule);
    this.updateBounds();
    return this;
  }

  setHeight(height: number): this {
    this.height = height;
    this.updateBounds();
    return this;
  }

  private updateBounds(): void {
    this.setBounds([
      -this.radius, -(this.height / 2 + this.radius), -this.radius,
      this.radius, (this.height / 2 + this.radius), this.radius
    ]);
  }

  build(): Collider {
    return super.build();
  }
}
