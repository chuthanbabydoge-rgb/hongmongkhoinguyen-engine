import { Vector3 } from "./Agent.js";

export class NavigationMesh {
  id: string;
  name: string;
  vertices: Vector3[];
  triangles: number[][];
  regions: NavigationRegion[];
  enabled: boolean;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
    this.vertices = [];
    this.triangles = [];
    this.regions = [];
    this.enabled = true;
  }

  addVertex(vertex: Vector3): void {
    this.vertices.push(vertex);
  }

  removeVertex(index: number): void {
    if (index >= 0 && index < this.vertices.length) {
      this.vertices.splice(index, 1);
    }
  }

  getVertex(index: number): Vector3 | null {
    return this.vertices[index] || null;
  }

  getVertices(): Vector3[] {
    return [...this.vertices];
  }

  addTriangle(v1: number, v2: number, v3: number): void {
    this.triangles.push([v1, v2, v3]);
  }

  removeTriangle(index: number): void {
    if (index >= 0 && index < this.triangles.length) {
      this.triangles.splice(index, 1);
    }
  }

  getTriangle(index: number): number[] | null {
    return this.triangles[index] || null;
  }

  getTriangles(): number[][] {
    return [...this.triangles];
  }

  addRegion(region: NavigationRegion): void {
    this.regions.push(region);
  }

  removeRegion(region: NavigationRegion): void {
    const index = this.regions.indexOf(region);
    if (index > -1) {
      this.regions.splice(index, 1);
    }
  }

  getRegions(): NavigationRegion[] {
    return [...this.regions];
  }

  findNearestVertex(position: Vector3): number {
    let nearestIndex = -1;
    let nearestDistance = Infinity;

    for (let i = 0; i < this.vertices.length; i++) {
      const vertex = this.vertices[i];
      const distance = this.calculateDistance(position, vertex);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = i;
      }
    }

    return nearestIndex;
  }

  findContainingTriangle(position: Vector3): number[] | null {
    for (const triangle of this.triangles) {
      if (this.isPointInTriangle(position, triangle)) {
        return triangle;
      }
    }
    return null;
  }

  private isPointInTriangle(point: Vector3, triangle: number[]): boolean {
    const v0 = this.vertices[triangle[0]];
    const v1 = this.vertices[triangle[1]];
    const v2 = this.vertices[triangle[2]];

    const area = this.calculateTriangleArea(v0, v1, v2);
    const area1 = this.calculateTriangleArea(point, v1, v2);
    const area2 = this.calculateTriangleArea(v0, point, v2);
    const area3 = this.calculateTriangleArea(v0, v1, point);

    return Math.abs(area - (area1 + area2 + area3)) < 0.001;
  }

  private calculateTriangleArea(a: Vector3, b: Vector3, c: Vector3): number {
    const ab = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
    const ac = { x: c.x - a.x, y: c.y - a.y, z: c.z - a.z };
    const cross = {
      x: ab.y * ac.z - ab.z * ac.y,
      y: ab.z * ac.x - ab.x * ac.z,
      z: ab.x * ac.y - ab.y * ac.x
    };
    return 0.5 * Math.sqrt(cross.x * cross.x + cross.y * cross.y + cross.z * cross.z);
  }

  private calculateDistance(a: Vector3, b: Vector3): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): NavigationMesh {
    const clone = new NavigationMesh(this.id, this.name);
    clone.vertices = [...this.vertices];
    clone.triangles = [...this.triangles];
    clone.regions = this.regions.map(r => r.clone());
    clone.enabled = this.enabled;
    return clone;
  }
}

export class NavigationRegion {
  id: string;
  name: string;
  triangleIndices: number[];
  cost: number;

  constructor(id: string, name: string, cost: number = 1) {
    this.id = id;
    this.name = name;
    this.triangleIndices = [];
    this.cost = cost;
  }

  addTriangleIndex(index: number): void {
    this.triangleIndices.push(index);
  }

  removeTriangleIndex(index: number): void {
    const idx = this.triangleIndices.indexOf(index);
    if (idx > -1) {
      this.triangleIndices.splice(idx, 1);
    }
  }

  getTriangleIndices(): number[] {
    return [...this.triangleIndices];
  }

  setCost(cost: number): void {
    this.cost = Math.max(0, cost);
  }

  getCost(): number {
    return this.cost;
  }

  clone(): NavigationRegion {
    const clone = new NavigationRegion(this.id, this.name, this.cost);
    clone.triangleIndices = [...this.triangleIndices];
    return clone;
  }
}
